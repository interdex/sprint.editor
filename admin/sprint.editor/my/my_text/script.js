sprint_editor.registerBlock('my_text', function ($, $el, data, settings, currentEditorParams) {
    data = $.extend({
        name: 'my_text',
        title: '',
        items: []
    }, data || {});

    data.name = 'my_text';

    if (data.content && (!data.items || !data.items.length)) {
        data.items = [data.content];
        delete data.content;
    }

    if (!$.isArray(data.items)) {
        data.items = [];
    }

    var self = this;

    function syncFromDom() {
        data.title = $el.find('.sp-title').val() || '';

        var arr = [];
        $el.find('.sp-mtext-item').each(function () {
            var v = $(this).find('.sp-mtext-value').val() || '';
            arr.push(v);
        });

        data.items = arr;
        data.name = 'my_text';
    }

    function rerender() {
        var html = sprint_editor.renderTemplate('my_text', data);
        $el.html(html);
        self.afterRender();
    }

    this.getData = function () {
        syncFromDom();
        return data;
    };

    this.collectData = function () {
        syncFromDom();
        return data;
    };

    this.afterRender = function () {
        $el.off('.my_text');

        $el.on('input.my_text', '.sp-title', function () {
            syncFromDom();
        });

        $el.on('input.my_text', '.sp-mtext-value', function () {
            syncFromDom();
        });

        $el.on('click.my_text', '.sp-btn-add-mtext', function (e) {
            e.preventDefault();
            syncFromDom();
            data.items.push('');
            rerender();
        });

        $el.on('click.my_text', '.sp-btn-del-mtext', function (e) {
            e.preventDefault();
            syncFromDom();
            var idx = $(this).closest('.sp-mtext-item').index();
            if (idx > -1) {
                data.items.splice(idx, 1);
            }
            rerender();
        });
    };

    rerender();
});
