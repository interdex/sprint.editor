sprint_editor.registerBlock('my_quote_mini', function ($, $el, data, settings, currentEditorParams) {
    data = $.extend(true, {
        name: 'my_quote_mini',
        quote: '',
        person_name: '',
        person_role: ''
    }, data || {});
    data.name = 'my_quote_mini';

    var self = this;

    function syncFromDom() {
        data.quote = $el.find('.sp-quote-text').val() || '';
        data.person_name = $el.find('.sp-quote-name').val() || '';
        data.person_role = $el.find('.sp-quote-role').val() || '';
        data.name = 'my_quote_mini';
    }

    function render() {
        var html = sprint_editor.renderTemplate('my_quote_mini', data);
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
        $el.off('.my_quote_mini');
        $el.on('input.my_quote', '.sp-quote-text, .sp-quote-name, .sp-quote-role', function () {
            syncFromDom();
        });
    };

    render();
});
