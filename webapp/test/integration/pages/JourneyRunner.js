sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project2/test/integration/pages/moviesList",
	"project2/test/integration/pages/moviesObjectPage"
], function (JourneyRunner, moviesList, moviesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project2') + '/test/flp.html#app-preview',
        pages: {
			onThemoviesList: moviesList,
			onThemoviesObjectPage: moviesObjectPage
        },
        async: true
    });

    return runner;
});

