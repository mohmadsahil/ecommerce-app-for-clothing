
import { Sequelize } from 'sequelize';
import db from '../models/index.js';
const { Product, ProductImage } = db;

export const getTopRatedProducts = async (req, res) => {
  try {
    const topRated = await Product.findAll({
      where: { status: 'active' },
      include: [
        {
          model: ProductImage,
          as: 'images',
          where: { is_primary: true },
          attributes: ['image_url', 'alt_text'],
          required: false
        }
      ],
      attributes: {
        include: [
          [
            Sequelize.literal('rating * LOG(1 + reviewCount)'),
            'weightedRating'
          ]
        ]
      },
      order: [[Sequelize.literal('weightedRating'), 'DESC']],
      limit: 10
    });

    res.status(200).json({
      success: true,
      message: 'Top Rated Products fetched successfully',
      data: topRated
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error', error });
  }
};

export const getBestDealsProducts = async (req, res) => {
  try {
    const bestDeals = await Product.findAll({
      where: { status: 'active' },
      include: [
        {
          model: ProductImage,
          as: 'images',
          where: { is_primary: true },
          attributes: ['image_url', 'alt_text'],
          required: false
        }
      ],
      attributes: {
        include: [
          [
            Sequelize.literal('ROUND((originalPrice - price) / originalPrice * 100, 2)'),
            'discountPercentage'
          ]
        ]
      },
      order: [[Sequelize.literal('discountPercentage'), 'DESC']],
      limit: 10
    });

    res.status(200).json({
      success: true,
      message: 'Best Deals Products fetched successfully',
      data: bestDeals
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error', error });
  }
};
