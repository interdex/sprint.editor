sprint_editor.registerBlock('my_prking_list', function ($, $el, data, settings, currentEditorParams) {
    data = $.extend({
        name: 'my_prking_list',
        top_text: '',
        items: []
    }, data || {});
    data.name = 'my_prking_list';
    if (!$.isArray(data.items)) {
        data.items = [];
    }
    if (!data.items.length) {
        data.items.push({
            num: '',
            is_green: 0,
            title: '',
            desc: '',
            addition: ''
        });
    }
    var self = this;
    function syncFromDom() {
        data.top_text = $el.find('.sp-parking-toptext').val() || '';
        var arr = [];
        $el.find('.sp-parking-item').each(function () {
            var $item = $(this);
            var num = $item.find('.sp-parking-num').val() || '';
            var isGreen = $item.find('.sp-parking-green').is(':checked');
            var itemTitle = $item.find('.sp-parking-caption').val() || '';
            var desc = $item.find('.sp-parking-desc').val() || '';
            var addition = $item.find('.sp-parking-addition').val() || '';
            arr.push({
                num: num,
                is_green: isGreen ? 1 : 0,
                title: itemTitle,
                desc: desc,
                addition: addition
            });
        });
        data.items = arr;
        data.name = 'my_prking_list';
    }
    function rerender() {
        var html = sprint_editor.renderTemplate('my_prking_list', data);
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
        $el.off('.my_prking_list');
        $el.on('input.my_prking_list change.my_prking_list', '.sp-parking-toptext, .sp-parking-num, .sp-parking-caption, .sp-parking-desc, .sp-parking-addition, .sp-parking-green', function () {
            syncFromDom();
        });
        $el.on('click.my_prking_list', '.sp-btn-add-parking', function (e) {
            e.preventDefault();
            syncFromDom();
            data.items.push({
                num: '',
                is_green: 0,
                title: '',
                desc: '',
                addition: ''
            });
            rerender();
        });
        $el.on('click.my_prking_list', '.sp-btn-del-parking', function (e) {
            e.preventDefault();
            syncFromDom();
            var idx = $(this).closest('.sp-parking-item').index();
            if (idx > -1) {
                data.items.splice(idx, 1);
            }
            if (!data.items.length) {
                data.items.push({
                    num: '',
                    is_green: 0,
                    title: '',
                    desc: '',
                    addition: ''
                });
            }
            rerender();
        });
    };
    rerender();
});
