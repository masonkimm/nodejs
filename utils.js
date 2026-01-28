function generateRandomNumber() {
  return Math.floor(Math.random() * 100)
}

const celciusToFahrenheit = (celsius) => {
  return (celsius * 9) / 5 + 32
}

module.exports = {
  generateRandomNumber,
  celciusToFahrenheit,
}