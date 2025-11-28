<template>
<div class="in-middle">
  <h1>PRÓXIMAMENTE</h1>
  <p>ACADEMIA VIDA TENIS</p>
</div>
</template>

<style>
.in-middle{
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translateY(-50%) translateX(-50%);
  text-align: center;
  color: white;
  text-shadow: 2px 2px 5px grey;
  font-family: Verdana, Helvetica, sans-serif
}

body {
  background: url('public/BANNER_SOON-NTXT-MBL.jpg') no-repeat fixed center;
  background-size: cover;
}

@media only screen and (min-width: 400px) {
  body {
    background: url('public/BANNER_SOON-NTXT-DSKTP.jpg') no-repeat fixed center;
    background-size: cover;
  }
}
</style>