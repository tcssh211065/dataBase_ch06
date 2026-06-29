$(function () {
    $("body").append(
        "<div id='goTopButton' style='display:none;z-index:5;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;' title='回到頂端'>" +
        "<img id='goTopImg' style='display:block;' />" +
        "<span id='goTopText' style='font-size:14px;color:#333;margin-top:5px;font-family:sans-serif;'>回到頂端</span>" +
        "</div>"
    );

    let img = "images/LeclercChib.png", // 設定圖檔
        locate = 0.7, // 按鈕位置
        right = 200, // 距離右邊距離
        opacity = 0.6, // 預設透明度
        speed = 800, // 捲動速度
        $button = $("#goTopButton"), // 最外層容器
        $img = $("#goTopImg");       // 裡面的圖片

    $img.attr("src", img); // 將圖設定到圖片標籤的 src


    function goTopMove() {
        let scrollH = $(document).scrollTop(),
            winH = $(window).height(),
            // 確保文字垂直排列
            css = { "top": winH * locate + "px", "position": "fixed", "right": right, "opacity": opacity, "display": scrollH > 20 ? "flex" : "none" };

        if (scrollH > 20) {
            $button.css(css);
            $button.fadeIn("slow");
        } else {
            $button.fadeOut("slow");
            $button.css(css);
        }
    };

    $(window).on({
        scroll: function () { goTopMove(); },
        resize: function () { goTopMove(); }
    });

    $button.on({
        mouseover: function () { $button.css("opacity", 1); },
        mouseout: function () { $button.css("opacity", opacity); },
        click: function () {
            // 網頁向上捲動
            $("html,body").animate({ scrollTop: 0 }, speed);

            // 放大整個容器（圖片連同文字一起放大）
            $button.css({ 'transform': 'translateY(-450px)', 'transition': 'transform 1s' });

            // 1秒後自動縮回原狀
            setTimeout(function () {
                $button.css({ 'transform': 'none', 'transition': 'transform 1s' });
            }, 1000);
        }
    });

    goTopMove();
});
