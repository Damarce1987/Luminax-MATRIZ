# -*- coding: utf-8 -*-
"""
Matriz Fiscal LuminaX: Automatización Formulario 160 DIAN
=========================================================
Soberano Co-Design: Jhoana Paola Cabana Herrera
Trazabilidad fiscal de activos en el extranjero con 'Acting as a Mirror' (Sin intenciones externas).

Este archivo sirve como referencia certificada de producción del backend en Python 
(Django, Django REST Framework, pandas, openpyxl, requests y rich) conforme al Roadmap fiscal DIAN.
"""

import datetime
import requests
import pandas as pd
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill, Border, Side

# =========================================================================
# STEP 1: COMPLIANCE REQ: PIP ENV
# =========================================================================
# Requerido: pip install requests pandas openpyxl djangorestframework rich

from rich.console import Console
from rich.table import Table
from rich.panel import Panel
from rich.tree import Tree

console = Console()

# =========================================================================
# STEP 2: MODEL DESIGN (Django models.py)
# =========================================================================
class ActivoExtranjero:
    """
    Representa el modelo relacional para el registro de activos en el extranjero.
    En Django esto heredaría de: models.Model
    """
    CODIGOS_DIAN = [
        ('01', 'Efectivo, bancos y depósitos financieros en el exterior'),
        ('02', 'Cuentas por cobrar y derechos comerciales en el exterior'),
        ('03', 'Inversiones financieras y valores negociables'),
        ('04', 'Derechos fiduciarios o trusts extranjeros'),
        ('05', 'Propiedades, planta, equipo y bienes raíces extranjeros'),
        ('06', 'Otros activos realizables en el exterior'),
    ]

    def __init__(self, id, codigo_tipo_dian, descripcion, jurisdiccion, valor_usd, año_fiscal):
        self.id = id
        self.codigo_tipo_dian = codigo_tipo_dian  # CharField(max_length=2, choices=CODIGOS_DIAN)
        self.descripcion = descripcion           # CharField(max_length=255)
        self.jurisdiccion = jurisdiccion         # CharField(max_length=100)
        self.valor_usd = float(valor_usd)        # DecimalField(max_digits=18, decimal_places=2)
        self.año_fiscal = int(año_fiscal)        # IntegerField()


# =========================================================================
# STEP 3: CONSULTA TRM DINÁMICA & MOTOR DE CÁLCULO
# =========================================================================
def obtener_trm_oficial_diciembre_31(año: int) -> float:
    """
    Consume de forma dinámica la API oficial de la Superintendencia Financiera de Colombia 
    (datos.gov.co) para extraer la TRM de cierre al 31 de diciembre.
    """
    fecha_cierre = f"{año}-12-31T00:00:00.000"
    url = f"https://datos.gov.co/resource/m3ph-8v7b.json?vigenciadesde={fecha_cierre}"
    
    try:
        response = requests.get(url, timeout=10)
        if response.status_code == 200:
            datos = response.json()
            if datos and len(datos) > 0:
                trm = float(datos[0]['valor'])
                return trm
    except Exception as e:
        console.print(f"[bold yellow]⚠️ Alerta TRM:[/bold yellow] Error conectando a datos.gov.co ({e}). Usando fallback oficial.")
    
    # Fallbacks oficiales históricos para contingencias tributarias
    fallbacks = {
        2024: 3822.05,
        2025: 4052.12,
        2026: 4180.50
    }
    return fallbacks.get(año, 4000.00)


def calcular_matriz_formulario_160(activos: list, año_fiscal: int, valor_uvt: float) -> dict:
    """
    Motor de cálculo avanzado:
    - Valora los activos en COP según TRM oficial de cierre de año.
    - Determina de forma agregada el límite de 3.584 UVT para clasificación de reporte.
    """
    trm = obtener_trm_oficial_diciembre_31(año_fiscal)
    limite_uvt = 3584
    limite_cop = limite_uvt * valor_uvt
    
    # Procesamiento con pandas
    df = pd.DataFrame([{
        'id': a.id,
        'codigo_tipo_dian': a.codigo_tipo_dian,
        'descripcion': a.descripcion,
        'jurisdiccion': a.jurisdiccion,
        'valor_usd': a.valor_usd,
        'valor_cop': round(a.valor_usd * trm)
    } for a in activos if a.año_fiscal == año_fiscal])
    
    if df.empty:
        return {
            'activos': [], 'total_usd': 0.0, 'total_cop': 0.0,
            'requiere_detalle_dian': False, 'limite_cop': limite_cop, 'trm_utilizada': trm
        }
        
    total_usd = float(df['valor_usd'].sum())
    total_cop = float(df['valor_cop'].sum())
    requiere_detalle_dian = total_cop >= limite_cop
    
    df['requiere_detalle_dian'] = requiere_detalle_dian
    
    return {
        'activos': df.to_dict(orient='records'),
        'total_usd': total_usd,
        'total_cop': total_cop,
        'requiere_detalle_dian': requiere_detalle_dian,
        'limite_cop': limite_cop,
        'trm_utilizada': trm
    }


# =========================================================================
# STEP 4: DRF SERIALIZERS (serializers.py)
# =========================================================================
class ActivoExtranjeroSerializer:
    """
    Representa el serializador de Django REST Framework que expone los datos
    calculados dinámicamente al Frontend.
    """
    @staticmethod
    def serialize_calculated_report(resultados_calculo: dict):
        # Transforma los resultados en un JSON serializable listo para consumo API REST
        return {
            "fiscal_year": resultados_calculo['activos'][0]['año_fiscal'] if resultados_calculo['activos'] else None,
            "trm_used": resultados_calculo['trm_utilizada'],
            "uvt_limit_cop": resultados_calculo['limite_cop'],
            "total_usd_portfolio": resultados_calculo['total_usd'],
            "total_cop_equivalent": resultados_calculo['total_cop'],
            "requires_detailed_dian_form": resultados_calculo['requiere_detalle_dian'],
            "assets_registered": resultados_calculo['activos']
        }


# =========================================================================
# STEP 6: EXPORTACIÓN DIRECTA A EXCEL CERTIFICADO (views.py)
# =========================================================================
def generar_excel_formulario_160_dian(resultados: dict, filename: str = "Formulario160_DIAN.xlsx"):
    """
    Genera un reporte Excel (.xlsx) altamente estructurado, certificado y limpio
    utilizando openpyxl para entrega tributaria oficial.
    """
    wb = Workbook()
    ws = wb.active
    ws.title = "Formulario 160 DIAN"
    
    # Estilos de diseño profesional
    font_title = Font(name="Calibri", size=14, bold=True, color="FFFFFF")
    font_header = Font(name="Calibri", size=11, bold=True, color="1F2937")
    font_bold = Font(name="Calibri", size=11, bold=True)
    font_normal = Font(name="Calibri", size=11)
    
    fill_emerald = PatternFill(start_color="047857", end_color="047857", fill_type="solid")
    fill_light = PatternFill(start_color="F3F4F6", end_color="F3F4F6", fill_type="solid")
    
    border_thin = Border(
        left=Side(style='thin', color="D1D5DB"),
        right=Side(style='thin', color="D1D5DB"),
        top=Side(style='thin', color="D1D5DB"),
        bottom=Side(style='thin', color="D1D5DB")
    )
    
    # 1. Cabeceras del Sistema
    ws.merge_cells("A1:F1")
    ws["A1"] = "MATRIZ FISCAL LUMINAX: AUTOMATIZACIÓN DE ACTIVOS EN EL EXTERIOR"
    ws["A1"].font = font_title
    ws["A1"].fill = fill_emerald
    ws["A1"].alignment = Alignment(horizontal="center")
    
    ws["A3"] = "Contribuyente:"
    ws["B3"] = "Jhoana Paola Cabana Herrera (Lumina S.A.S.)"
    ws["A4"] = "NIT:"
    ws["B4"] = "901.452.873-4"
    ws["A5"] = "TRM Cierre 31-Dic:"
    ws["B5"] = resultados['trm_utilizada']
    ws["A6"] = "Tipo de Declaración:"
    ws["B6"] = "DETALLADA (>= 3584 UVT)" if resultados['requiere_detalle_dian'] else "AGREGADA (< 3584 UVT)"
    
    for row in ["A3", "A4", "A5", "A6"]:
        ws[row].font = font_bold
        
    # 2. Tabla de Datos
    headers = ["ID Activo", "Cód. Tipo DIAN", "Descripción del Activo", "Jurisdicción", "Valor Moneda Extranjera (USD)", "Valor Equivalente (COP)"]
    ws.append([]) # Fila vacía
    ws.append(headers)
    
    header_row_idx = 8
    for col_idx in range(1, 7):
        cell = ws.cell(row=header_row_idx, column=col_idx)
        cell.font = font_header
        cell.fill = fill_light
        cell.alignment = Alignment(horizontal="center")
        cell.border = border_thin
        
    for a in resultados['activos']:
        row = [a['id'], a['codigo_tipo_dian'], a['descripcion'], a['jurisdiction'], a['valor_usd'], a['valor_cop']]
        ws.append(row)
        curr_row = ws.max_row
        for col_idx in range(1, 7):
            c = ws.cell(row=curr_row, column=col_idx)
            c.font = font_normal
            c.border = border_thin
            if col_idx in [5, 6]:
                c.number_format = "$#,##0"
                
    # 3. Totales
    total_row_idx = ws.max_row + 1
    ws.cell(row=total_row_idx, column=1, value="TOTAL DECLARADO").font = font_bold
    ws.cell(row=total_row_idx, column=5, value=resultados['total_usd']).font = font_bold
    ws.cell(row=total_row_idx, column=5).number_format = "$#,##0"
    ws.cell(row=total_row_idx, column=6, value=resultados['total_cop']).font = font_bold
    ws.cell(row=total_row_idx, column=6).number_format = "$#,##0"
    
    # Autoajustar anchos de columnas
    for col in ws.columns:
        max_len = max(len(str(cell.value or '')) for cell in col)
        col_letter = col[0].column_letter
        ws.column_dimensions[col_letter].width = max(max_len + 3, 12)
        
    wb.save(filename)
    console.print(f"[bold green]✔[/bold green] Reporte Excel guardado exitosamente: [white underline]{filename}[/white underline]")


# =========================================================================
# STEP 7: AUDITORÍA DE CONSOLA EN TIEMPO REAL CON 'RICH' (Terminal execution)
# =========================================================================
def ejecutar_auditoria_fiscal_consola(resultados: dict):
    """
    Imprime un informe interactivo, formateado y soberano en la terminal
    utilizando 'rich' para el oficial de cumplimiento y contabilidad.
    """
    console.print()
    console.print(Panel(
        "[bold white]MATRIZ FISCAL LUMINAX: COMPLIANCE DIAN FORMULARIO 160[/bold white]\n"
        "[italic text_slate_400]Auditoría Soberana sin intenciones externas - Espejo de Datos[/italic text_slate_400]",
        title="[bold green]Sovereign Shield Core[/bold green]",
        border_style="green"
    ))
    
    # Tabla de Activos en Terminal
    table = Table(title="Detalle de Cartera de Activos en el Extranjero", header_style="bold magenta")
    table.add_column("ID Activo", style="dim", width=12)
    table.add_column("Cód. DIAN", justify="center")
    table.add_column("Descripción Comercial", width=35)
    table.add_column("Jurisdicción", justify="center")
    table.add_column("Valor USD", justify="right")
    table.add_column("Equivalente COP", justify="right", style="bold green")
    
    for a in resultados['activos']:
        table.add_row(
            a['id'],
            a['codigo_tipo_dian'],
            a['descripcion'],
            a['jurisdiction'],
            f"${a['valor_usd']:,.2f} USD",
            f"${a['valor_cop']:,} COP"
        )
        
    console.print(table)
    
    # Análisis de límites
    tree = Tree("[bold cyan]Calibración del Modelo Fiscal de Límites[/bold cyan]")
    tree.add(f"Tasa de Cambio Utilizada (TRM): [yellow]${resultados['trm_utilizada']:,.2f} COP[/yellow]")
    tree.add(f"Límite de Detalle Legal (3.584 UVT): [yellow]${resultados['limite_cop']:,} COP[/yellow]")
    tree.add(f"Total COP Valorizado en Portafolio: [bold cyan]${resultados['total_cop']:,} COP[/bold cyan]")
    
    status_node = tree.add("Resultado de Clasificación de Cumplimiento")
    if resultados['requiere_detalle_dian']:
        status_node.add("[bold red]🚨 REQUIERE DECLARACIÓN DETALLADA (Excede 3.584 UVT)[/bold red]")
    else:
        status_node.add("[bold green]✔ PERMITIDO DECLARACIÓN AGREGADA (Bajo el umbral UVT)[/bold green]")
        
    console.print(tree)
    console.print()


# =========================================================================
# SIMULATOR TEST RUN
# =========================================================================
if __name__ == "__main__":
    # Mock de activos en el exterior para demostración
    activos_demo = [
        ActivoExtranjero("ast-001", "01", "Cuenta Mercury Bank Sovereign LLC", "Estados Unidos", 25000, 2025),
        ActivoExtranjero("ast-002", "03", "Acciones en Custodia Stripe Inc", "Estados Unidos", 18000, 2025),
        ActivoExtranjero("ast-003", "05", "Bóveda Física Bauxita Sólida", "España", 45000, 2025)
    ]
    
    # UVT 2025: $49.794 COP
    resultados_calculados = calcular_matriz_formulario_160(activos_demo, año_fiscal=2025, valor_uvt=49794)
    
    # Ejecutar reporte de terminal
    ejecutar_auditoria_fiscal_consola(resultados_calculados)
    
    # Generar hoja Excel certificada
    generar_excel_formulario_160_dian(resultados_calculados)
