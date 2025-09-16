module.exports.index = function(req, res) {
    res.render('index', { title: 'Loc8r' });
};

module.exports.signin = function(req, res) {
    res.render('signin', { title: 'Loc8r' });
};
module.exports.review = function(req, res) {
    res.render('review', { title: 'Loc8r' });
};
