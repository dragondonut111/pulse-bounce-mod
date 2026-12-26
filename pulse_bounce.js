
elements.pulse = {
    color: ["#00ffff", "#0088ff", "#ffffff"],
    behavior: behaviors.WALL,
    category: "energy",
    state: "solid",
    density: 1,
    tick: function(pixel) {
        if (!pixel.bounceDirection) {
            pixel.bounceDirection = [1, 0];
        }

        let dx = pixel.bounceDirection[0];
        let dy = pixel.bounceDirection[1];

        let nextX = pixel.x + dx;
        let nextY = pixel.y + dy;

        if (!isEmpty(nextX, nextY, true)) {
            pixel.bounceDirection = [-dx, -dy];
        } else {
            movePixel(pixel, nextX, nextY);
        }
    }
};
