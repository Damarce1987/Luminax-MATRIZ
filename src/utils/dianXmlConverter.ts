import { z } from 'zod';
import { create } from 'xmlbuilder2';

// Definición del esquema para validación de datos comerciales
export const CommercialSaleSchema = z.object({
  invoiceNumber: z.string().min(1),
  date: z.string().datetime(), // ISO 8601
  customer: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string().email(),
  }),
  items: z.array(z.object({
    description: z.string(),
    quantity: z.number().positive(),
    price: z.number().positive(),
    total: z.number().positive(),
  })),
  total: z.number().positive(),
  cufe: z.string().min(1), // Añadido CUFE
});

export type CommercialSale = z.infer<typeof CommercialSaleSchema>;

/**
 * Convierte un objeto de venta comercial a XML formato DIAN (UBL 2.1 simplificado).
 */
export function convertToDianXml(data: CommercialSale): string {
  // Validar datos antes de convertir
  const validatedData = CommercialSaleSchema.parse(data);

  // Crear estructura XML básica UBL 2.1
  const doc = create({ version: '1.0', encoding: 'UTF-8' })
    .ele('Invoice', { 
      'xmlns': 'urn:oasis:names:specification:ubl:schema:xsd:Invoice-2',
      'xmlns:cac': 'urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2',
      'xmlns:cbc': 'urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2',
      'xmlns:ds': 'http://www.w3.org/2000/09/xmldsig#' // namespaces para Firma
    })
      .ele('cbc:ID').txt(validatedData.invoiceNumber).up()
      .ele('cbc:UUID', { schemeName: 'CUFE-SHA384' }).txt(validatedData.cufe).up()
      .ele('cbc:IssueDate').txt(validatedData.date.split('T')[0]).up()
      // Placeholder para la firma (será insertado por el proceso de firma)
      .ele('ds:Signature', { 'Id': 'SignatureDIAN' }).up()
      .ele('cac:AccountingCustomerParty')
        .ele('cac:Party')
          .ele('cac:PartyName')
            .ele('cbc:Name').txt(validatedData.customer.name).up()
          .up()
        .up()
      .up()
      .ele('cac:InvoiceLine');

  validatedData.items.forEach((item, index) => {
    doc
      .ele('cbc:ID').txt((index + 1).toString()).up()
      .ele('cbc:InvoicedQuantity', { unitCode: '94' }).txt(item.quantity.toString()).up()
      .ele('cbc:LineExtensionAmount').txt(item.total.toFixed(2)).up()
      .ele('cac:Item')
        .ele('cbc:Description').txt(item.description).up()
      .up()
      .ele('cac:Price')
        .ele('cbc:PriceAmount').txt(item.price.toFixed(2)).up()
      .up()
    .up(); // Line
  });

  return doc.end({ prettyPrint: true });
}
