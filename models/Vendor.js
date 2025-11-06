module.exports = (sequelize, DataTypes) => {
  const Vendor = sequelize.define("Vendor", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contact: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  //Vendor has many Product
  Vendor.associate = (models) => {
    Vendor.hasMany(models.Product);
  };
  return Vendor;
};
