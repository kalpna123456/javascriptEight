let Input = document.getElementById('input');
let Showbox = document.getElementById('show-box');
let form = document.getElementById('form');
let Mainpart = document.querySelectorAll('.inside-one-img');




form.addEventListener('submit',function(e){
    e.preventDefault();
    let Boxinput = Input.value.toLowerCase().trim();
    Showbox.innerHTML ="";


Mainpart.forEach(function(item){
  let title = item.querySelector('img').alt.toLowerCase().trim();



if(Boxinput === title){
                // Sirf img dikhane ke liye:
            Showbox.innerHTML = item.querySelector('img').outerHTML;

    
}

});
   // Loop ke baad check karein ke Showbox abhi bhi khali hai ya nahi
    if (Showbox.innerHTML === "") {
        Showbox.innerHTML = "sorry not img";
    }
});