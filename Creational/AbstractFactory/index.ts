// Base 'concrete' products.
// These are concrete because their types won't change,
// there will only be variance from these concrete types.
interface Car {
  drive(): void;
  tow(motorbike: Motorbike): void;
}
interface Motorbike {
  rideOn(): void;
  tow(): void;
}

interface VehicleFactory {
  createCar(): Car;
  createMotorbike(): Motorbike;
}

// Variant Classes of base 'concrete' products.
// This will create a 'family' or 'group' of products with similar variance, i.e modern or classic.
class ModernCar implements Car {
  drive() {
    console.log("Driving in modern car");
  }

  // While this does technically accept arguments of the same base class,  
  // only objects within the same 'family' or 'group' are actually compatible with each other.
  // In this case it would need a modern motorbike in order to work correctly.
  tow(motorbike: Motorbike) {
    console.log(motorbike.tow());
  }
}
class ModernMotorbike implements Motorbike {
  rideOn() {
    console.log("Riding on modern motorbike");
  }
  tow() {
    console.log("Towing modern motorbike");
  }
}

class ClassicCar implements Car {
  drive() {
    console.log("Driving in classic car");
  }
  tow(motorbike: Motorbike) {
    console.log(motorbike.tow());
  }
}
class ClassicMotorbike implements Motorbike {
  rideOn() {
    console.log("Riding on classic motorbike");
  }
  tow() {
    console.log("Towing classic motorbike");
  }
}

// Variant Factories, Producing Variant products, implementing base factory interface.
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

function createVehicles(factory: VehicleFactory) {
  const car = factory.createCar();
  const motorbike = factory.createMotorbike();

  car.drive();
  car.tow(motorbike);
  motorbike.rideOn();
}

// Calling code
createVehicles(new ModernVehicleFactory());
createVehicles(new ClassicVehicleFactory());