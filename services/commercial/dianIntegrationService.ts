import { CommercialSale, convertToDianXml } from '../../src/utils/dianXmlConverter';
import {
  calculateCUFE,
  calculateSoftwareSecurityCode,
  DIAN_SOFTWARE_PROPIO_CONFIG
} from '../dianCryptoUtils';

export async function processStripePaymentData(stripeEvent: any): Promise<void> {
  const invoice = stripeEvent.data.object;
  const now = new Date((invoice.created || Math.floor(Date.now() / 1000)) * 1000);
  const fecFac = now.toISOString().split('T')[0];
  const horFac = `${now.toISOString().split('T')[1].slice(0, 8)}-05:00`;
  const invoiceNumber = invoice.number || 'SEV-1001';
  const totalAmount = Number(invoice.amount_due || 0) / 100;
  const tipoAmb: '1' | '2' =
    process.env.DIAN_ENV === '1' ? '1' : '2';
  const clTec = process.env.DIAN_CLAVE_TECNICA || '';
  const softwareId = process.env.DIAN_SOFTWARE_ID || '';
  const pin = process.env.DIAN_SOFTWARE_PIN || '';
  if (!clTec || !softwareId || !pin) {
    throw new Error(
      'DIAN no configurado: define DIAN_SOFTWARE_ID, DIAN_SOFTWARE_PIN y DIAN_CLAVE_TECNICA en variables de entorno del servidor.'
    );
  }

  const { cufeHex } = await calculateCUFE({
    numFac: invoiceNumber,
    fecFac,
    horFac,
    valFac: totalAmount,
    nitOfe: DIAN_SOFTWARE_PROPIO_CONFIG.nit,
    nitAdq: String(invoice.customer || '222222222222'),
    clTec,
    tipoAmb,
    valImp1: 0,
    valImp2: 0,
    valImp3: 0,
    valTot: totalAmount
  });

  const { securityCodeHex } = await calculateSoftwareSecurityCode(
    softwareId,
    pin,
    invoiceNumber
  );

  const sale: CommercialSale = {
    invoiceNumber,
    date: now.toISOString(),
    customer: {
      id: String(invoice.customer || '222222222222'),
      name: invoice.customer_name || 'Cliente',
      email: invoice.customer_email || 'cliente@example.com'
    },
    items: (invoice.lines?.data || []).map((line: any) => ({
      description: line.description || 'Producto',
      quantity: line.quantity || 1,
      price: (line.unit_amount || 0) / 100,
      total: (line.amount || 0) / 100
    })),
    total: totalAmount,
    cufe: cufeHex
  };

  const xml = convertToDianXml(sale);
  console.log(
    `[DIAN] Enviando XML UBL 2.1 (Amb=${tipoAmb}, CUFE=${cufeHex.slice(0, 16)}..., SSC=${securityCodeHex.slice(0, 16)}...)...`
  );

  const dianEndpoint =
    tipoAmb === '1'
      ? 'https://vpfe.dian.gov.co/WcfDianCustomerServices.svc'
      : 'https://vpfe-hab.dian.gov.co/WcfDianCustomerServices.svc';

  const response = await fetch(dianEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/xml'
    },
    body: xml
  });

  if (!response.ok) {
    throw new Error(`Error enviando a DIAN: ${response.statusText}`);
  }
}
