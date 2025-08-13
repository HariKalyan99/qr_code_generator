import React, { useState, useRef } from 'react';
import { QRCode, Input, Button, Space, message, Tooltip, Typography, Divider } from 'antd';
import { base64VarthanaSvg } from '../../utils/assetMapper/assetData';

const { Paragraph, Text } = Typography;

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
        alignItems: 'center',
        gap: 24,
        background: '#f0f2f5',
        paddingTop: 20,
      }}
    >
      {/* Always visible tooltip content */}
      <div style={{ maxWidth: 800, background: '#fff', padding: 16, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <Text strong>Example QR Code URLs:</Text>
        <Paragraph copyable>http://customer-qa.varthana.com/?li=stblr1349e&lt=s&ref=gtr</Paragraph>
        <Paragraph copyable>http://customer-qa.varthana.com/?li=tlS18AGR-AGR-003500&lt=t&ref=fal</Paragraph>
        <Divider style={{ margin: '8px 0' }} />
        <Paragraph>
          <Text code>li</Text> → Loan ID (<Text italic>prefix defines type</Text>) <br />
          <Text code>st...</Text> → Student Loan <br />
          <Text code>tl...</Text> → Trust/School Loan <br />
          <Text code>lt</Text> → Loan type (<Text code>s</Text> for Student, <Text code>t</Text> for Trust/School) <br />
          <Text code>ref</Text> → Department (optional for current logic)
        </Paragraph>
      </div>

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
