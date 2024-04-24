// Base Interfaces
interface Car {
  drive(): void;
}
interface Motorbike {
  rideOn(): void;
}

interface VehicleFactory {
  createCar(): Car;
  createMotorbike(): Motorbike;
}

// Variant Classes, implementing base interfaces
class ModernCar implements Car {
  drive() {
    console.log("Driving in modern car");
  }
}
class ModernMotorbike implements Motorbike {
  rideOn() {
    console.log("Riding on modern motorbike");
  }
}

class ClassicCar implements Car {
  drive() {
    console.log("Driving in classic car");
  }
}
class ClassicMotorbike implements Motorbike {
  rideOn() {
    console.log("Riding on classic motorbike");
  }
}

// Variant Factories, Producing Variant products, implementing base factory interface
class ModernVehicleFactory implements VehicleFactory {
  createCar(): Car {
    return new ModernCar();
  }
  createMotorbike(): Motorbike {
    return new ModernMotorbike();
  }
}

class ClassicVehicleFactory implements VehicleFactory {
  createCar(): Car {
    return new ClassicCar();
  }
  createMotorbike(): Motorbike {
    return new ClassicMotorbike();
  }
}

function createVehicle(factory: VehicleFactory) {
  const car = factory.createCar();
  const motorbike = factory.createMotorbike();

  car.drive();
  motorbike.rideOn();
}

// Calling code
createVehicle(new ModernVehicleFactory());
createVehicle(new ClassicVehicleFactory());