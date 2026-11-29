ej.base.enableRipple(window.ripple)


    /**
     * Default PPTX editor sample
     */
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar, ej.pptxeditor.ThumbnailView, ej.pptxeditor.Magnification, ej.pptxeditor.Navigation, ej.pptxeditor.Print, ej.pptxeditor.SlideShow);

    var container = document.getElementById('container');
    var editor = new ej.pptxeditor.PptxEditor({
        id: 'editor', theme: "tailwind3",
        documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
    }, container);
