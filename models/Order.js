module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define("Order", {
    total_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Order.associate = (models) => {
    Order.belongsTo(models.Customer);
    Order.hasMany(models.OrderItem);
  };
  return Order;
};
