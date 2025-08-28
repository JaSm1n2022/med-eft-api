// TODO
const http = require('http');

class App {
  constructor({ app }) {
    this.app = app;
  }

  async run({ port }) {
    const server = http.createServer(this.app.callback());

    server.listen(port, () => {
      // eslint-disable-next-line no-console
      console.info(`Server is running on port : ${port} ✅`);
    });
  }
}

module.exports = App;
