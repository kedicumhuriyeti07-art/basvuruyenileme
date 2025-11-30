exports.handler = async (event) => {
  const { email } = JSON.parse(event.body);

  return {
    statusCode: 200,
    body: JSON.stringify({ message: `Son onay verildi: ${email}` })
  };
};
