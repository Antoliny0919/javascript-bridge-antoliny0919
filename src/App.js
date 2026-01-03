import InputView from './InputView.js';


class App {
  async play() {
    const bridgeSize = await InputView.readBridgeSize();
  }
}

export default App;
