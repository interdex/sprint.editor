sprint_editor.registerBlock('my_image_caption', function ($, $el, data, settings, currentEditorParams) {
    data = $.extend(true, {
        name: 'my_image_caption',
        img_src: '',
        img_title: '',
        img_credit: ''
    }, data || {});
    data.name = 'my_image_caption';

    var self = this;

    function syncFromDom() {
        data.img_title = $el.find('.sp-img-title').val() || '';
        data.img_credit = $el.find('.sp-img-credit').val() || '';
        data.name = 'my_image_caption';
    }

    function render() {
        var html = sprint_editor.renderTemplate('my_image_caption', data);
        $el.html(html);
        bindEvents();
    }

    function bindEvents() {
        $el.off('.my_image_caption');

        $el.on('change.my_image_caption', '.sp-img-file', function () {
            var file = this.files && this.files[0] ? this.files[0] : null;
            if (!file) {
                return;
            }
            var reader = new FileReader();
            reader.onload = function (ev) {
                data.img_src = ev.target.result || '';
                render();
            };
            reader.readAsDataURL(file);
        });

        $el.on('input.my_image_caption', '.sp-img-title', function () {
            data.img_title = $(this).val() || '';
        });

        $el.on('input.my_image_caption', '.sp-img-credit', function () {
            data.img_credit = $(this).val() || '';
        });
    }

    this.getData = function () {
        syncFromDom();
        return data;
    };

    this.collectData = function () {
        syncFromDom();
        return data;
    };

    render();
});
