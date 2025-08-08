import React, { useState, useRef } from 'react';
import { QRCode, Input, Button, Space, message } from 'antd';
import { base64VarthanaSvg } from '../../utils/assetMapper/assetData';

const QRCodeGenerator = () => {
  const [value, setValue] = useState('https://customer.varthana.com/');
  const qrRef = useRef(null);

  const downloadQRCode = (type = 'png') => {
    const canvas = qrRef.current?.querySelector('canvas');

    if (!canvas) {
      message.error('QR code not rendered yet');
      return;
    }

    const mimeType = type === 'jpg' ? 'image/jpeg' : 'image/png';
    const dataUrl = canvas.toDataURL(mimeType);

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `qr-code.${type}`;
    link.click();
  };

  const downloadAsPDF = () => {
    const canvas = qrRef.current?.querySelector('canvas');

    if (!canvas) {
      message.error('QR code not rendered yet');
      return;
    }

    const imageData = canvas.toDataURL('image/png');

    // Create a simple PDF using a new window and native APIs
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(`
        <html>
          <head><title>QR Code PDF</title></head>
          <body style="margin:0; padding:40px; display:flex; justify-content:center; align-items:center;">
            <img src="${imageData}" style="width:300px; height:auto;" />
            <script>
              window.print();
              window.onafterprint = () => window.close();
            </script>
          </body>
        </html>
      `);
      win.document.close();
    } else {
      message.error('Failed to open PDF window');
    }
  };

  return (
    <div
      style={{
        height: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 24,
        padding: 20,
        background: '#f0f2f5',
      }}
    >
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter text or URL"
        style={{ width: 400 }}
      />

      <div
        ref={qrRef}
        style={{
          background: 'white',
          padding: 16,
        }}
      >
        <QRCode
          errorLevel="H"
          value={value || ' '}
          icon={base64VarthanaSvg}
          iconSize={50}
        />
      </div>

      <Space>
        <Button type="primary" onClick={() => downloadQRCode('png')}>
          Download PNG
        </Button>
        <Button onClick={() => downloadQRCode('jpg')}>Download JPG</Button>
        <Button type="dashed" onClick={downloadAsPDF}>
          Download PDF
        </Button>
      </Space>
    </div>
  );
};

export default QRCodeGenerator;
