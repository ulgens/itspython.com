// Global site tag (gtag.js) - Google Analytics
window.dataLayer = window.dataLayer || [];
function gtag() {
    window.dataLayer.push(arguments);
}
gtag("js", new Date());
gtag("config", "G-RGJ3EZ3TPZ");

(function () {
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=G-RGJ3EZ3TPZ";
    document.head.appendChild(script);
})();

window.onload = function () {
    var words = ["phyton", "pyhton", "pytohn"];
    var active_word = 1;
    setInterval(function () {
        if (words.length == active_word)
            active_word = 0;
        document.getElementById("word").innerHTML = words[active_word++];
    }, 1000);
};

!function (d, s, id) {
    var js, fjs = d.getElementsByTagName(s)[0];
    if (!d.getElementById(id)) {
        js = d.createElement(s);
        js.id = id;
        js.src = "https://platform.twitter.com/widgets.js";
        fjs.parentNode.insertBefore(js, fjs);
    }
}(document, "script", "twitter-wjs");
