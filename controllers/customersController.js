const Customer = require("../model/Customer");

const getAllCustomers = async (req, res) => {
  try {
    const allCustomers = await Customer.find();
    res.status(200).json(allCustomers);
  } catch (err) {
    console.log(err);
  }
};

const createCustomer = async (req, res) => {
  const { firstname, lastname, phone, email, birthDate } = req.body;
  if (!firstname || !lastname || !phone || !email || !birthDate) {
    // console.log('fill the fields afterwords');
    // res.cookie("myCookie", { message: "all fields are required" }, {httpOnly: true});
    console.log("fill the missing fields asap");
  }
  try {
    const newCustomer = await Customer.create(req.body);
    res.status(201).json({ "success: new Customer created": newCustomer });
  } catch (err) {
    console.log(err);
    res.cookie("err", JSON.stringify(err));
  }
};

const updateCustomer = async (req, res) => {
  const _id = req.body._id;
  try {
    if (!_id) return res.status(400).json("_id is required");
    const foundCustomer = await Customer.findByIdAndUpdate(_id, req.body, {
      new: true,
      upsert: true,
    });
    res.status(201).json(foundCustomer);
  } catch (err) {
    console.log(err);
  }
};

const deleteCustomer = async (req, res) => {
  const { _id } = req.body;
  try {
    if (!_id) return res.status(400).json("_id is required");
    const result = await Customer.findOneAndDelete({ _id: _id });
    result
      ? res.status(200).json(`customer with _id ${_id} is deleted`)
      : res.status(400).json(`no customer with _id ${_id} is found`);
  } catch (err) {
    console.log(err);
  }
};

const getCustomer = async (req, res) => {
  const { _id } = req.params;
  try {
    if (!_id) return res.status(400).json("_id is required");
    let foundCustomer = await Customer.findOne({ _id: _id });
    if (!foundCustomer)
      return res.status(400).json(`no customer found with _id ${_id}`);
    res.status(200).json(foundCustomer);
  } catch (err) {
    console.log(err);
  }
};

module.exports = {
  getAllCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  getCustomer,
};
