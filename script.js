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

window.twttr = (function (d, s, id) {
    var js, fjs = d.getElementsByTagName(s)[0],
        t = window.twttr || {};
    if (d.getElementById(id)) return t;
    js = d.createElement(s);
    js.id = id;
    js.src = "https://platform.x.com/widgets.js";
    fjs.parentNode.insertBefore(js, fjs);

    t._e = [];
    t.ready = function (f) {
        t._e.push(f);
    };

    return t;
}(document, "script", "twitter-wjs"));
