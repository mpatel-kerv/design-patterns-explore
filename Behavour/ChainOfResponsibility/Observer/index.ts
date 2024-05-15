//Subject to be observed using an event emitter
class VolumeControllerSubject extends EventEmitter {
  private _volume: number = 50;

  public get volume(): number {
    return this._volume;
  }

  constructor() {
    super();
    this.on("newListener", (eventName) => {
      console.log(`Added a new listener to the '${eventName}' event`);
    });
    this.on("removeListener", (eventName) => {
      console.log(`Removed a listener of the ${eventName} event from the list`);
    });
  }

  volumeUp(): void {
    this._volume += 5;
    this.emit("volumeUp", this._volume);
  }

  volumeDown(): void {
    this._volume -= 5;
    this.emit("volumeDown", this._volume);
  }
}

//Observer
class LoggingObserver {
  constructor(private volumeController: VolumeControllerSubject) {
    this.volumeController.on("volumeUp", this.volumeUpObserver);
    this.volumeController.on("volumeDown", this.volumeDownObserver);
  }

  private volumeUpObserver(volume) {
    console.log(`Volume up, now the volume value is ${volume}`);
  }

  private volumeDownObserver(volume) {
    console.log(`Volume down, now the volume value is ${volume}`);
  }

  //Method to unsubscribe observer
  public stopObservingVolumeDown() {
    this.volumeController.removeListener("volumeDown", this.volumeDownObserver);
  }
}

const volumeController = new VolumeControllerSubject();
const loggingObserver = new LoggingObserver(volumeController);

volumeController.volumeUp();
volumeController.volumeDown();

//Unsubscribe observer so methods emitted from subject are no longer recived
loggingObserver.stopObservingVolumeDown();

volumeController.volumeUp();
volumeController.volumeDown();
