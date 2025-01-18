const Item = require('../model/Item');

const getAllItems = async (req, res) => {
    try {
        const allItems = await Item.find();
        res.status(200).json(allItems);
    } catch (err) {
        throw new Error(err)
    }
}

const createItem = async (req, res) => {
    if (!req.body?.item) return res.status(400).send('item is required')

    try {
        const reqBody = req.body;
        const allItems = await Item.find();
        const id = allItems.length ? allItems.length + 1 : 1;
        const newItem = await Item.create({ ...reqBody, id });
        res.status(201).json({newItem: newItem})
    } catch (err) {
        res.sendStatus(400);
        throw new Error(err)
    }
}

const updateItem = async (req, res) => {
    const id = req.body?.id;
    if (!id) return res.sendStatus(400);
    try {
        const foundItem = await Item.findOne({ id: id });
        foundItem.checked ? foundItem.checked = false : foundItem.checked = true;
        await foundItem.save();
        res.status(201).json(foundItem);
    } catch (err) {
        console.log(err)
    }
}

const deleteItem = async (req, res) => {
    if(!req.body?.id) return res.status(400).json('bad request, id is required')
    const id = req.body.id;
    try {
        const result = await Item.findOneAndDelete({ id: id }).exec();
        res.status(201).json(result ? result : `no item with id ${id} found`);

    } catch (err) {
        res.sendStatus(400);
        console.log(err);
        throw new Error(err);
    }
}

const getItem = async (req, res) => {
    const id = req.params.id;
    try {
        const foundItem = await Item.findOne({ id: id });
        if (!foundItem) res.status(400).json(`no item with id ${id} found`);
        res.status(200).json(foundItem);
    } catch (err) {
        res.sendStatus(400);
        throw new Error(err)
    }
}

module.exports = {
    getAllItems,
    createItem,
    updateItem,
    deleteItem,
    getItem
}