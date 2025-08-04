export const Libros = 
[
    {titulo: '', urlPortada: '', urlContenido: ''}
]


/*

Opcion 1

<!--div class="center rowAlignCenter margin20 facebookButton" style="margin-bottom: 40px;">
      <ion-img
        src="../../../../assets/images/facebook.png"
        style="width: 28px; height: 28px; object-fit: contain"
      >
      </ion-img>
      <ion-text class="whiteColor16Bold" style="margin-left: 20px">
        Accede con Facebook
      </ion-text>
    </!--div -->


<!--ion-footer class="logo-footer">
  - var blocks = 16;
- var title = ["The Color Chucknorris", "The Phisherman and His Wife", "The Little Browser Engine That Couldn’t", "The DOM-Tree", "Sliding Into Auto-DMs", "Copying and Pasting from Stack Overflow","WordPress Updates Breaking Stuff","Waiting for Internet Explorer to Die","Copypaste Customer Support","Catchy Clickbait Titles and Buzzwords","Spamming with Scrapebox"];
- var bookStart = 6;
- var dummyText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

mixin bookTitle(t)
  - if (t >= bookStart && t < bookStart + title.length) {
    .spine=title[t - bookStart]
  - }
  
mixin divBlock(d)
  div(class="block b" + d)
    .block-inner
      .back
      .bottom
      .front
      .left
      .right
      .top

mixin labelBlock(l)
  - var bookId = l - bookStart;
  label(for="book" + (bookId + 1),class="block b" + l)
    .block-inner
      .back
      .bottom
      .front
        +bookTitle(l)
      .left
      .right(data-title=title[bookId])
        .cover
        .contents
          h1="Chapter 1"
          p=dummyText
      .top

form.container
  - for (var r = 1; r <= title.length; ++r) {
    input(type="radio",name="title",id="book" + r)
  - }
  .surface
    - for (var b = 1;b <= blocks;++b) {
      - if (b >= bookStart && b < bookStart + title.length) {
        +labelBlock(b)
      - }
      - else {
        +divBlock(b)
      - }
    - }
  input(type="reset",value="Return")


  $sqSize: 16px;
$contW: 100%;
$contH: 100%;
$xSpaces: 24;
$ySpaces: 14;
$zSpaces: 19;
$xAngle: 80deg;
$zAngle: 0deg;
$books: 11;
$bookStart: 6;
$trans: 0.25s;

// font sizing
$fFontSize: $sqSize*0.75;
$rFontSize: $sqSize*1.5;
$cntntFontSize: $sqSize*0.7;

// non-book colors
$btnColor: #c22;
$shelfColor: #441e12;


// parameters: x-pos,y-pos,z-pos, width,depth,height, color, is-book
$blocks:
  // shelf
  (2,1,1, 22,14,1, $shelfColor, false),
  (1,14,1, 24,1,18, $shelfColor, false),
  (1,1,1, 1,13,18, $shelfColor, false),
  (24,1,1, 1,13,18, $shelfColor, false),
  (1,1,19, 24,14,1, $shelfColor, false),
  // books
  (2,3,2, 2,11,14, #c00000, true),
  (4,3,2, 2,11,15, #891a21, true),
  (6,3,2, 2,10,16, #bf3e22, true),
  (8,3,2, 2,10,14, #0e4326, true),
  (10,3,2, 2,11,15, #0066cc, true),
  (12,3,2, 2,11,16, #0f7b7e, true),
  (14,3,2, 2,10,15, #084e6f, true),
  (16,3,2, 2,11,16, #0b0823, true),
  (18,3,2, 2,10,14, #38103d, true),
  (20,3,2, 2,10,15, #443344, true),
  (22,3,2, 2,10,16, #666777, true);

@mixin grid($c, $s) {
  $fontS: $s/3;
  $xC: #c00;
  $yC: #080;
  background-image:
    repeating-linear-gradient(
      180deg,
      $c,
      $c 1px,
      transparent 1px,
      transparent $s
    ),
    repeating-linear-gradient(
      -90deg,
      $c,
      $c 1px,
      transparent 1px,
      transparent $s
    );
  border-bottom: 1px solid $xC;
  border-left: 1px solid $yC;
  &::before, &::after {
    display: block;
    font-size: $fontS;
    position: absolute;
    text-align: center;
    width: $fontS;
    height: $fontS;
  }
  &::before {
    color: $yC;
    content: "y";
    top: 0;
    left: -$fontS;
  }
  &::after {
    color: $xC;
    content: "x";
    right: 0;
    bottom: -$fontS;
  }
}
@mixin placeBlock($x, $y, $z, $w, $d, $h, $c, $isBook) {
  display: block;
  transform: translate3d(
    $sqSize*($x - 1),
    $sqSize*(-$y - ($d - 1)),
    ($sqSize*$z) + ($sqSize*($h - 1))
  );
  .block-inner > div {
    background-color: $c;
	&.top, &.bottom {
      width: $sqSize * $w;
      height: $sqSize * $d;
    }
    &.top  {
      transform: rotateX(-90deg) translateY(-$sqSize*($d - 1));
    }
    &.bottom {
      transform: rotateX(-90deg) translateY(-$sqSize*($d - 1)) translateZ($sqSize*$h);
    }
	&.front, &.back, &.left, &.right {
		&::before {
			background-color: #000;
			content: "";
			width: 100%;
			height: 100%;
		}
	}
    &.front, &.back {
      width: $sqSize * $w;
      height: $sqSize * $h;
	  &::before {
	  	opacity: 0.2;
	  }
    }
    &.front {
      transform: translateZ($sqSize * ($d - 1));
    }
    &.left, &.right {
      width: $sqSize * $d;
      height: $sqSize * $h;
	  @if ($isBook == true) {
	    &::before {
	  	  opacity: 0;
	    }
	  }
	  @else {
	    &::before {
	  	  opacity: 0.4;
	    }	
	  }
    }
    &.right {
      transform: rotateY(-270deg) translate3d($sqSize, 0, $sqSize*($w - $d));
	  transform-style: preserve-3d;
	  @if ($isBook == true) {
		background-color: #fff;
		&::after {
		  background-color: $c;
		  content: attr(data-title);
		}
	  }
    }
    @if ($isBook == true) {
      $pgC: #aaa;
	  &.top, &.back, &.bottom, {
		background: {
		  	color: #fff;
			image: repeating-linear-gradient(90deg,transparent, transparent 21%, $pgC 21%, $pgC 25%, transparent 25%, transparent 46%, $pgC 46%, $pgC 50%, transparent 50%);
			size: $sqSize $sqSize;
		};
	  }
    }
  }
}
:root {
	font-size: 20px;
}
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body, input {
  font-family: "Hind", sans-serif;
  font-size: 1em;
}
body {
  background-color: #ccc;
  height: 100vh;
  margin: 0;
}
input {
	position: absolute;
}
input[type=radio] {
	top: -20px;
	left: -20px;
	&:checked ~ input[type=reset] {
		visibility: visible;
	}
}
input[type=reset] {
	background-color: $btnColor;
	border: 0;
	border-radius: 0;
	color: #fff;
	padding: 0.5em 0.75em;
	bottom: 5%;
	left: 50%;
	visibility: hidden;
	transform: translateX(-50%);
	transition: background-color 0.2s;
	-webkit-appearance: none;
	appearance: none;
	&:hover, &:focus {
		background-color: lighten($btnColor,0.2);
	}
	&:active {
		background-color: darken($btnColor,0.2);
	}
}
.container {
  animation: fadeIn $trans $trans linear forwards;
  display: flex;
  margin: auto;
  opacity: 0;
  overflow: hidden;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: $contW;
  height: $contH;
  perspective: 800px;
  transform-style: preserve-3d;
}
.surface {
  //@include grid(#888, $sqSize);
  display: block;
  width: $sqSize * $xSpaces;
  height: $sqSize * $ySpaces;
  margin: auto;
  transform-style: preserve-3d;
  transform: translateY($sqSize * $zSpaces/2) rotateX($xAngle) rotateZ($zAngle);
  transition: transform $trans;
  will-change: transform;
}
.block {
  display: none;
  transform-style: preserve-3d;
  position: absolute;
  bottom: 0;
}
.block-inner div {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  position: absolute;
  width: $sqSize;
  height: $sqSize;
}
.block-inner {
  position: relative;
  width: $sqSize;
  transition: transform $trans linear;
  transform-style: preserve-3d;
  transform: rotateX(-90deg) translateZ($sqSize);
}
.back {
  transform: translateZ(-$sqSize) rotateY(180deg);
}
.left {
  transform-origin: center left;
  transform: rotateY(270deg) translateX(-$sqSize);
}
.right {
  transform-origin: top right;
  &::after, div {
	top: 0;
	left: 0;
	transform-origin: 0 50%;
	transition: transform $trans $trans linear;
  }
  &::after {
  	backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    color: #fff;
  	font-size: $rFontSize;
  	line-height: $rFontSize;
	text-align: center;
	padding: 20% 5%;
	position: absolute;
	width: 100%;
	height: 100%;
	z-index: 2;
  }
  div {
    width: 100%;
    height: 100%;
  }
}
.top, .bottom {
  transform-origin: top center;
}
.spine, .right::after, .contents h1 {
  font: {
  	family: "Lora", serif;
  	weight: bold;
  };
  -webkit-font-smoothing: antialiased;
}
.spine {
  background: transparent;
  color: #ccc;
  font-size: $fFontSize;
  line-height: $fFontSize;
  top: 0;
  left: 0;
  transform: rotate(90deg) translate($sqSize*0.75,-50%);
  white-space: nowrap;
  width: 0;
  height: $sqSize;
}
.cover {
	background-color: #fff;
	z-index: 1;
}
.contents {
	font-size: $cntntFontSize;
	padding: $sqSize;
	h1 {
		font-size: 2em;
	}
	p {
		font-family: "Source Sans Pro", serif;
	}
}


// one block only
@if length(nth($blocks,1)) == 1 {
  .b1 {
      @include placeBlock(
        nth($blocks, 1),
        nth($blocks, 2),
        nth($blocks, 3),
        nth($blocks, 4),
        nth($blocks, 5),
        nth($blocks, 6),
        nth($blocks, 7),
        nth($blocks, 8)
      );
    }
}
// more than one block
@else {
  @for $b from 1 through length($blocks) {
    .b#{$b} {
      @include placeBlock(
        nth(nth($blocks, $b), 1),
        nth(nth($blocks, $b), 2),
        nth(nth($blocks, $b), 3),
        nth(nth($blocks, $b), 4),
        nth(nth($blocks, $b), 5),
        nth(nth($blocks, $b), 6),
        nth(nth($blocks, $b), 7),
        nth(nth($blocks, $b), 8)
      );
    }
  }
}


label:nth-child(n+#{$bookStart}):nth-child(-n+#{$bookStart + $books}):hover .block-inner {
	transform: rotateX(-90deg) translateZ($sqSize*4);
}
@for $i from 1 through $books {
	input[type=radio]:nth-child(#{$i}) ~ .surface {
		label:nth-child(#{$i + $bookStart - 1}) .block-inner {
			animation: returnBook $trans linear;
		}
	}
	input[type=radio]:nth-child(#{$i}):checked ~ .surface {
		transform: translate(50% - (0% + ((2/$xSpaces) * 100) * $i),$sqSize * $zSpaces/2) rotateX($xAngle) rotateZ($zAngle);
		label:nth-child(#{$i + $bookStart - 1}) .block-inner {
			animation: viewBook $trans $trans linear forwards;
			&:hover {
				.right::after, .cover {
					transform: rotateY(-135deg);
				}
			}
		}
	}
}

@keyframes fadeIn {
	from {opacity: 0;}
	to {opacity: 1;}
}
@keyframes viewBook {
	from {transform: rotateX(-90deg) translateZ($sqSize*4) rotateY(0);}
	50% {transform: rotateX(-90deg) translateZ($sqSize*15) rotateY(0);}
	to {transform: rotateX(-90deg) translateZ($sqSize*15) rotateY(-90deg) rotateZ(-90deg + $xAngle) translateZ($sqSize*-5);}
}
@keyframes returnBook {
	from {transform: rotateX(-90deg) translateZ($sqSize*15) rotateY(-90deg) rotateZ(-90deg + $xAngle) translateZ($sqSize*-5);}
	50% {transform: rotateX(-90deg) translateZ($sqSize*15) rotateY(0);}
	to {transform: rotateX(-90deg) translateZ($sqSize) rotateY(0);}
}

</!--ion-footer -->

*/

/*
Opcion 2

<!-- Please heart it if you like! -->
#book
  #top
  #front
  #right
  #bottom
  #shadow
  #bookmark
    %div
      %div
        %div
          %div
  #bookmark-shadow

#flip
  #front
    %div
      %div
        %div
          %div
            %div
              %div
                %div
                  %div
                    %div
                      %div

  #back
    %div
      %div
        %div
          %div
            %div
              %div
                %div
                  %div
                    %div
                      %div
                      
                      
%h4 CSS 3D Bending Effect - Page Flip

// remember to use - transform-style: preserve-3d; 
html,body {
    height:100%;
    overflow: hidden;
  }
  body {
    background: radial-gradient(#E4CEA6, #9C8763);
    perspective: 900px;
    margin: 0;
  }
  #flip {
    animation: wrapper 6s ease-in-out infinite;
    height: 350px;
    width: 253px; 
    position: absolute;
    left: 50%;
    top: 30%;
    transform: translateZ(-10px) rotateX(60deg) rotateZ(29deg) rotateY(0deg);
    transform-style: preserve-3d;
    transform-origin: 0 0 0;
  }
  @keyframes wrapper {
    50% {
      transform: translateZ(-10px) rotateX(60deg) rotateZ(29deg) rotateY(-180deg);
    }
  }
  #flip div {
    height: 350px;
    width: 24px;
    position: absolute;
    left: calc(100% - 1px);
    transform-origin: 0 100%;
    transform-style: preserve-3d;
    background-size: 253px 350px;
  }
  #flip #front, 
  #flip #front div {
    background-image: url(http://blogs.slj.com/afuse8production/files/2012/06/Hobbit1.jpg);
    box-shadow: inset rgba(255,255,255,0.3) 0px -1px 0 0,#35582C 0px 1px 0px 0px;
  }
  #flip #front > div > div > div > div > div > div > div > div > div > div { 
    box-shadow: inset rgba(255,255,255,0.3) -1px -1px 0 0, #35582C 1px 1px 0px 0px;
  }
  
  #flip #back,
  #flip #back div {
    background-image: url(https://s3-us-west-2.amazonaws.com/s.cdpn.io/164210/map1_.jpg); 
  }
  
  #flip > div {  left: 0;  background-position-x: 0; }
  #flip div > div { background-position-x: -23px; animation: page 6s ease-in-out infinite; }
  #flip div > div > div { background-position-x : -46px; } 
  #flip div > div > div > div { background-position-x : -69px; }
  #flip div > div > div > div > div { background-position-x : -92px; }
  #flip div > div > div > div > div > div { background-position-x : -115px; }
  #flip div > div > div > div > div > div > div { background-position-x : -138px; }
  #flip div > div > div > div > div > div > div > div  { background-position-x : -161px; }
  #flip div > div > div > div > div > div > div > div > div { background-position-x : -184px; }
  #flip div > div > div > div > div > div > div > div > div > div { background-position-x : -207px; }
  #flip div > div > div > div > div > div > div > div > div > div > div { background-position-x : -229px; }
  
  
  @keyframes page {
    15% { transform: rotateY(-10deg); }
    50% { transform: rotateY(-2deg); }
    65% { transform: rotateY(10deg); }
    100% { transform: rotateY(0deg); }
  }
  
  #book {
    width: 248px;
    height: 350px;
    position: absolute;
    left:50%;
    top: 30%;
    transform: translate3d(0px,0px,-10px) rotateX(60deg) rotateZ(29deg);
    transform-style: preserve-3d;
    -webkit-transform-origin: 0 0 0;
  }
  @keyframes book {
    25% {
      box-shadow: inset rgba(0,0,0,.2) 0px 0 50px -140px;
    }
    50% {
      box-shadow: inset rgba(0,0,0,.2) 0px 0 50px -140px;
    }
    100% {
      box-shadow: inset rgba(0,0,0,.2) 510px 0 50px -140px;
    }
  }
  #book #top {
    animation: book 6s ease-in-out infinite;
    background: url(https://s3-us-west-2.amazonaws.com/s.cdpn.io/164210/map2.jpg);
    background-size: 100% 100%;
    background-position: 100%;
    box-shadow: inset rgba(0,0,0,0.2) 510px 0 50px -140px;
    height: 350px;
    width: 248px;
    position: absolute;
    left: 0;
    top: 0;
  }
  #book #bottom {
    background: #E7DED1;
    box-shadow: rgba(83, 53, 13, 0.2) 4px 2px 1px,
                #35582C 1px 1px 0px 0px;
    height: 350px;
    width: 253px;
    position: absolute;
    transform: translateZ(-40px);
    left: 0;
    top: 0;
  }
  #book #shadow {
    animation: shadow 6s ease-in-out infinite;
    box-shadow: inset rgba(83, 53, 13, 0) -200px 0 150px -140px;
    height: 350px;
    width: 248px;
    position: absolute;
    left: -100%;
    top: 0;
    transform: translateZ(-40px);
  }
  @keyframes shadow {
    20% {
      box-shadow: inset rgba(83, 53, 13, 0) -200px 0 150px -140px;
    }
    50% { 
      box-shadow: inset rgba(83, 53, 13, 0.3) -350px 0 150px -140px;
    }
    60% { 
      box-shadow: inset rgba(83, 53, 13, 0) -200px 0 150px -140px;
    }
  }
  #book #front {
    background: -webkit-linear-gradient(top,#FCF6EA, #D8D1C3);
    background-size: 100% 2px; 
    box-shadow: inset #C2BBA2 3px 0 0px, #35582C -2px 1px 0px 0px;
    height: 40px;
    width: 251px;
      left: -3px;
    position: absolute;
    bottom: -40px;
    transform: rotateX(-90deg);
    transform-origin: 50% 0;
    border-top-left-radius: 5px;
    border-bottom-left-radius: 5px;
  }
  #book #right {
    background: -webkit-linear-gradient(left,#DDD2BB, #BDB3A0);
    background-size: 2px 100%; 
    box-shadow: inset rgba(0,0,0,0) 0 0 0 20px;
    height: 100%;
    width: 40px;
    position: absolute;
    right: -40px;
    top: 0;
    transform: rotateY(90deg);
    transform-origin: 0 50%;
  }
  
  h4 {
    position: absolute;
    bottom: 20px;
    left: 20px;
    margin: 0;
    font-weight: 200;
    opacity: 1;
      font-family: sans-serif;
    color: rgba(0,0,0,0.3); 
  }
  
  
  
  #bookmark {
    position: absolute;
    transform: translate3d(20px,350px,-16px);
    transform-style: preserve-3d;
  }
  #bookmark div {
    background: rgb(151, 88, 88);
    box-shadow: rgb(133,77,77) 1px 0;
    height: 10px;
    width: 20px;
    position: absolute;
    top: 9px;
    transform: rotateX(-14deg);
    transform-origin: 50% 0;
    transform-style: preserve-3d;
  }
  #bookmark > div > div {
    background: linear-gradient(to bottom, rgb(151, 88, 88), rgb(189, 123, 123), rgb(151, 88, 88));
  }
  #bookmark > div > div > div {
    background: linear-gradient(to bottom,rgb(151, 88, 88),rgb(133, 77, 77));
  }
  #bookmark > div > div > div > div {
    background: none;
    border-top: 0px solid transparent;
    border-right: 10px solid rgb(133, 77, 77);
    border-bottom: 10px solid transparent;
    border-left: 10px solid rgb(133, 77, 77);
    height: 0;
    width: 0;
  }
  #bookmark-shadow {
    background: linear-gradient(to bottom,rgba(83, 53, 13, 0.25),rgba(83, 53, 13, 0.11));
    height: 15px;
    width: 20px;
    position: absolute;
    transform: translate3d(12px,350px,-25px) rotateX(-90deg) skewX(20deg);
    transform-origin: 0 0;
  }


*/
