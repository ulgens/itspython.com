window.onload = function () {
    var words = ["phyton", "pyhton", "pytohn"];
    var active_word = 1;
    setInterval(function () {
        if (words.length == active_word)
            active_word = 0;
        document.getElementById("word").innerHTML = words[active_word++];
    }, 1000);
};

