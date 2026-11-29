import jwt drom 'jsonwebtoken';
import { selectUserByUsername } from '../models/user-model.js';
import 'dotenv/config';

const postLogin = async (req, res) => {
    console.log('postLogin', req.body);
    const user = await selectUserByUsername(req.body.username);
    console.log('user found?', user);
    if (user.password === req.body.password) {
        const token = jwt.sign(user, process.env.JWT_SECRET, 
            { expiresIn: process.env.JWT_EXPIRES_IN 
            });
        res.json({...user, token });
    } else {
        res.sendStatus(401);
    }
};

export {postLogin};