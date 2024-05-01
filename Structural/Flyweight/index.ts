type BulkyImageData = string;
type Color = string;

interface FlyWeightSpriteType {
  imageData: BulkyImageData;
  colour: Color;
  metaData: string;
}

interface sprite {
  spriteType: FlyWeightSpriteType;
  position_x: number;
  position_y: number;
}

// needs to be immutable. Should be controlled by a factory.
const bullet: FlyWeightSpriteType = {
  imageData: "jxzclvkdufglsndlsnd",
  colour: "red",
  metaData: "{}",
};

const bulletStorm: sprite[] = [];

for (let i = 0; i < 5000; i += 1) {
  const position_x = Math.random() * 1000;
  const position_y = Math.random() * 1000;
  const newBullet: sprite = { spriteType: bullet, position_x, position_y };
  bulletStorm.push(newBullet);
}

// because we have a lot of sprites we want to extract the repeated intrinsic values (imageData, etc) from the mutable changing values(position)
