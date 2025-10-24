

//carousel

//Array storage class
let carouselArr = [];



//class Carousel
class Carousel {
    constructor(image, title, url){
        this.image = image;
        this.title = title;
        this.url = url;
    }

      
    static Start(arr){
            if(arr && arr.length > 0){
                Carousel._Arr = arr;
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel._Slide();
                Carousel._interval = setInterval(Carousel.Next, 4000);
                document.getElementById('carousel-prev').addEventListener('click', Carousel.Previous);
                document.getElementById('carousel-next').addEventListener('click', Carousel.Next);
            }
    }

    static _Slide() {
        const carouselImage = document.getElementById('carousel');
        const carouselTitle = document.getElementById('carousel-title');

        const slideAtual = Carousel._Arr[Carousel._sequence];

        carouselImage.innerHTML = `<img src="../img/${slideAtual.image}" alt="">`;
        carouselTitle.innerHTML = `<a href="${slideAtual.url}">${slideAtual.title}</a>`;
    }

    static Previous(){
        clearInterval(Carousel._interval);

        Carousel._sequence--;
        if (Carousel._sequence < 0) {
            Carousel._sequence = Carousel._size - 1;
        }
        Carousel._Slide();

        Carousel._interval = setInterval(Carousel.Next, 4000);ç
    
    }

    static Next(){
        clearInterval(Carousel._interval);

        Carousel._sequence++;
        if (Carousel._sequence >= Carousel._size) {
            Carousel._sequence = 0;
        }

        Carousel._Slide();

        Carousel._interval = setInterval(Carousel.Next, 4000);
    
    }
};