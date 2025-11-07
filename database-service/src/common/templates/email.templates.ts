export class EmailTemplates {
  static createPaymentTokenTemplate(
    customerName: string,
    token: string,
    sessionId: string,
    amount: number,
    expirationMinutes: number = 10,
  ): string {
    return `
  <!DOCTYPE html>
  <html>
  <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Token de Confirmación de Pago</title>
      <style>
          body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              background-color: #f4f4f4;
              margin: 0;
              padding: 0;
          }
          .container {
              max-width: 600px;
              margin: 0 auto;
              background: #ffffff;
              border-radius: 10px;
              overflow: hidden;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 30px 20px;
              text-align: center;
          }
          .header h1 {
              margin: 0;
              font-size: 24px;
              font-weight: bold;
          }
          .content {
              padding: 30px;
          }
          .token-display {
              background: #f8f9fa;
              border: 2px dashed #dee2e6;
              border-radius: 8px;
              padding: 20px;
              text-align: center;
              margin: 20px 0;
          }
          .token {
              font-size: 32px;
              font-weight: bold;
              letter-spacing: 8px;
              color: #e83e8c;
              background: #fff;
              padding: 15px;
              border-radius: 5px;
              display: inline-block;
              margin: 10px 0;
          }
          .info-box {
              background: #e7f3ff;
              border-left: 4px solid #007bff;
              padding: 15px;
              margin: 20px 0;
              border-radius: 4px;
          }
          .details {
              background: #f8f9fa;
              border-radius: 8px;
              padding: 20px;
              margin: 20px 0;
          }
          .detail-row {
              display: flex;
              justify-content: space-between;
              margin-bottom: 10px;
              padding-bottom: 10px;
              border-bottom: 1px solid #e9ecef;
          }
          .detail-row:last-child {
              border-bottom: none;
              margin-bottom: 0;
              padding-bottom: 0;
          }
          .warning {
              background: #fff3cd;
              border: 1px solid #ffeaa7;
              border-radius: 5px;
              padding: 15px;
              margin: 20px 0;
              color: #856404;
          }
          .footer {
              background: #f8f9fa;
              padding: 20px;
              text-align: center;
              color: #6c757d;
              font-size: 12px;
          }
          .button {
              display: inline-block;
              background: #007bff;
              color: white;
              padding: 12px 30px;
              text-decoration: none;
              border-radius: 5px;
              font-weight: bold;
              margin: 10px 0;
          }
          @media (max-width: 600px) {
              .container {
                  margin: 10px;
              }
              .content {
                  padding: 20px;
              }
              .token {
                  font-size: 24px;
                  letter-spacing: 6px;
              }
          }
      </style>
  </head>
  <body>
      <div class="container">
          <div class="header">
              <h1>Billetera Virtual</h1>
              <p>Token de Confirmación de Pago</p>
          </div>

          <div class="content">
              <h2>Hola ${customerName},</h2>
              <p>Has solicitado realizar un pago en nuestro sistema. Para completar la transacción, utiliza el siguiente token de confirmación:</p>

              <div class="token-display">
                  <p style="margin: 0 0 10px 0; font-weight: bold;">Tu código de verificación:</p>
                  <div class="token">${token}</div>
                  <p style="margin: 10px 0 0 0; font-size: 14px; color: #666;">
                      Este token expirará en ${expirationMinutes} minutos
                  </p>
              </div>

              <div class="info-box">
                  <strong>Importante:</strong> No compartas este código con nadie. Nuestro equipo nunca te pedirá tu token de confirmación.
              </div>

              <div class="details">
                  <h3 style="margin-top: 0;">Detalles de la Transacción</h3>
                  <div class="detail-row">
                      <span><strong>Monto:</strong></span>
                      <span style="font-weight: bold; color: #28a745;">$${parseFloat(amount.toString()).toFixed(2)}</span>
                  </div>
                  <div class="detail-row">
                      <span><strong>ID de Sesión:</strong></span>
                      <span style="font-family: monospace; font-size: 12px;">${sessionId}</span>
                  </div>
                  <div class="detail-row">
                      <span><strong>Fecha de Solicitud:</strong></span>
                      <span>${new Date().toLocaleString('es-ES')}</span>
                  </div>
              </div>

              <div class="warning">
                  <strong>Tiempo Límite:</strong> Tienes ${expirationMinutes} minutos para usar este token antes de que expire. 
                  Si no realizas la confirmación, la sesión se cancelará automáticamente.
              </div>

              <p>Si no solicitaste este pago, por favor ignora este mensaje o contacta con nuestro soporte inmediatamente.</p>

              <p style="margin-top: 30px;">
                  Atentamente,<br>
                  <strong>El equipo de Billetera Virtual</strong>
              </p>
          </div>

          <div class="footer">
              <p>© ${new Date().getFullYear()} Billetera Virtual. Todos los derechos reservados.</p>
              <p>Este es un mensaje automático, por favor no respondas a este correo.</p>
          </div>
      </div>
  </body>
  </html>
      `;
  }

  static createPaymentConfirmationTemplate(
    customerName: string,
    amount: number,
    newBalance: number,
    transactionId: string,
  ): string {
    return `
  <!DOCTYPE html>
  <html>
  <head>
      <meta charset="utf-8">
      <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 20px; }
          .header { background: #28a745; color: white; padding: 20px; text-align: center; border-radius: 5px; }
          .content { background: white; padding: 20px; border-radius: 5px; margin-top: 10px; }
          .success { color: #28a745; font-weight: bold; }
          .detail { margin: 10px 0; padding: 10px; background: #f8f9fa; border-radius: 3px; }
      </style>
  </head>
  <body>
      <div class="container">
          <div class="header">
              <h1>Pago Confirmado</h1>
          </div>
          <div class="content">
              <h2>Hola ${customerName},</h2>
              <p class="success">¡Tu pago ha sido confirmado exitosamente!</p>
              <div class="detail">
                  <strong>Monto pagado:</strong> $${parseFloat(amount.toString()).toFixed(2)}<br>
                  <strong>Nuevo saldo:</strong> $${newBalance.toFixed(2)}<br>
                  <strong>ID de transacción:</strong> ${transactionId}<br>
                  <strong>Fecha:</strong> ${new Date().toLocaleString('es-ES')}
              </div>
              <p>Gracias por usar nuestro servicio.</p>
          </div>
      </div>
  </body>
  </html>
      `;
  }
}
