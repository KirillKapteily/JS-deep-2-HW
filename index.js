//1
let slider = document.querySelector('.slider__input');
let image = document.querySelector('.slider__image');

let updateImage = () => {
    let slivar = slider.value;

    width = slivar;
    height = slivar;
    image.style.width = width + 'px';
    image.style.height = height + 'px';
}
const debounceInp = _.debounce(updateImage, 300);
slider.addEventListener("input", debounceInp);

//2
const block = document.querySelector('#box');
let mouseX = 0;
let mouseY = 0;

let mouseMove = (e) => {

    mouseX = e.clientX;
    mouseY = e.clientY;


    let blockPositionX = block.offsetWidth / 2;
    let blockPositionY = block.offsetHeight / 2;

    let out = mouseX - blockPositionX;
    let out2 = mouseY - blockPositionY;
    block.style.left = out + "px";
    block.style.top = out2 + "px";

}

const debounceMouse = _.debounce(mouseMove, 100);
let posBlockAndMouse = 0;
document.addEventListener('mousemove', debounceMouse);
