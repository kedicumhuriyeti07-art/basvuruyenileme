exports.handler = async (event) => {
  const { token } = event.queryStringParameters;

  return {
    statusCode: 200,
    headers: { "Content-Type": "text/html" },
    body: `
      <!DOCTYPE html>
      <html lang="tr">
      <head><meta charset="UTF-8"><title>Onay</title></head>
      <body>
        <h2>Hesabınız onaylandı</h2>
        <p>${token} adresi için e‑posta onayı tamamlandı.</p>
        <p>Yönetici son onayı verdikten sonra hesabınız tamamen aktif olacaktır.</p>
      </body>
      </html>
    `
  };
};
