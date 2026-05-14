class ModernChair {
    hasLegs() { return true; }
    sitOn() { console.log("Sitting on a modern chair."); }
}

class VictorianChair {
    hasLegs() { return true; }
    sitOn() { console.log("Sitting on a victorian chair."); }
}

class ModernSofa {
    lieOn() { console.log("Lying on a modern sofa."); }
}

class VictorianSofa {
    lieOn() { console.log("Lying on a victorian sofa."); }
}
/////////////////////////////////////////////////////////////
class ModernFurnitureFactory {
    createChair() {
        return new ModernChair();
    }
    createSofa() {
        return new ModernSofa();
    }
}

class VictorianFurnitureFactory {
    createChair() {
        return new VictorianChair();
    }
    createSofa() {
        return new VictorianSofa();
    }
}
////////////////////////////////////////////////////////////////////
class FurnitureShop {
    constructor(factory) {
        this.factory = factory;
    }

    orderSet() {
        const chair = this.factory.createChair();
        const sofa = this.factory.createSofa();

        chair.sitOn();
        sofa.lieOn();
    }
}
////////////////////////////////////////////////////////////////////////
const clientConfig = "modern"; 
let factory;

if (clientConfig === "modern") {
    factory = new ModernFurnitureFactory();
} else {
    factory = new VictorianFurnitureFactory();
}

const shop = new FurnitureShop(factory);
shop.orderSet();