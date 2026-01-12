const express = require('express');
const usersCtrl = require('../controllers/usersController');
const categoriesCtrl = require('../controllers/categoriesController');
const pizzasCtrl = require('../controllers/pizzasController');
const ordersCtrl = require('../controllers/ordersController');
const pizza_imagesCtrl = require('../controllers/pizza_imagesController');
const pizza_sizesCtrl = require('../controllers/pizza_sizesController');
const contactsCtrl = require('../controllers/contactsController');
const reviewsCtrl = require('../controllers/reviewsController');
const wishlistsCtrl = require('../controllers/wishlistsController');
const messagesCtrl = require('../controllers/messagesController');
const { upload } = require('../middlewares/upload');
const auth = require('../middlewares/auth');
const authRoutes = require('./auth');
const bannersRoutes = require('./banners');

const router = express.Router();

// Auth routes
router.use('/auth', authRoutes);

/* Users */
router.post('/users', usersCtrl.create);
router.get('/users', usersCtrl.list);
router.get('/users/:id', usersCtrl.getOne);
router.put('/users/:id', usersCtrl.update);
router.delete('/users/:id', usersCtrl.remove);

/* Categories */
router.post('/categories', categoriesCtrl.create);
router.get('/categories', categoriesCtrl.list);
router.get('/categories/:id', categoriesCtrl.getOne);
router.put('/categories/:id', categoriesCtrl.update);
router.delete('/categories/:id', categoriesCtrl.remove);

/* Pizzas */
router.post('/pizzas', pizzasCtrl.create);
router.get('/pizzas', pizzasCtrl.list);
router.get('/pizzas/active', pizzasCtrl.listActive);
router.get('/pizzas/:id', pizzasCtrl.getOne);
router.put('/pizzas/:id', pizzasCtrl.update);
router.delete('/pizzas/:id', pizzasCtrl.remove);

// Pizza images
router.post('/pizzas/:pizza_id/images', auth, upload.array('images', 5), pizza_imagesCtrl.upload);
router.get('/pizzas/:pizza_id/images', pizza_imagesCtrl.list);
router.delete('/pizzas/:pizza_id/images/:id', auth, pizza_imagesCtrl.remove);

/* Pizza Sizes */
router.post('/pizza-sizes', pizza_sizesCtrl.create);
router.get('/pizza-sizes', pizza_sizesCtrl.list);
router.get('/pizza-sizes/:id', pizza_sizesCtrl.getOne);
router.put('/pizza-sizes/:id', pizza_sizesCtrl.update);
router.delete('/pizza-sizes/:id', pizza_sizesCtrl.remove);

/* Orders */
router.post('/orders', ordersCtrl.create);
router.get('/orders', ordersCtrl.listAll);
router.get('/orders/:id', ordersCtrl.getOne);
router.get('/users/:user_id/orders', ordersCtrl.listForUser);
router.put('/orders/:id/status', ordersCtrl.updateStatus);
router.delete('/orders/:id', ordersCtrl.remove);

/* Reviews */
router.post('/reviews', reviewsCtrl.createOrUpdate);
router.get('/pizzas/:pizza_id/reviews', reviewsCtrl.listByProduct);
router.get('/reviews/pending', auth, reviewsCtrl.getPending);
router.delete('/pizzas/:pizza_id/reviews/:user_id', auth, reviewsCtrl.remove);

/* Wishlists */
router.post('/wishlists', wishlistsCtrl.add);
router.get('/users/:user_id/wishlists', wishlistsCtrl.list);
router.delete('/users/:user_id/wishlists/:pizza_id', wishlistsCtrl.remove);

/* Banners */
router.use('/banners', bannersRoutes);

/* Chat Messages */
router.get('/messages/chat/users', auth, messagesCtrl.getChatUsers);
router.get('/messages/chat/user/:userId', auth, messagesCtrl.getChatHistory);
router.post('/messages/chat', messagesCtrl.sendMessage);

/* Contacts */
router.post('/contacts', contactsCtrl.create);
router.get('/contacts', auth, contactsCtrl.list);
router.get('/contacts/:id', auth, contactsCtrl.getOne);
router.delete('/contacts/:id', auth, contactsCtrl.remove);

module.exports = router;
