import sequelize from "../utils/dbcon.js";
import User from "../model/userModel.js";

const setUser = async (req, res, next) => {
    try {
        const t = await sequelize.transaction();
        const user = req.body;
        const userExists = await User.findAll({
            where: {
                email: user.email,
            },
        });

        if (userExists.length > 0 && userExists[0].isActive) {
            return res.status(400).json({
                erros: ["Email already activated!"],
                message: "Register failed!",
            });
        } else if (userExists.length > 0 && !userExists[0].isActive && Date.parse(userExists[0].expireTime) > new Date()) {
            return res.status(400).json({
                errors: ["Email already registered!, please check your email"],
                message: "Register failed!"
            });
        } else {
            User.destroy({
                where: {
                    email: user.email,
                },
            });
        }

        const newUser = await User.create(
            {
                ...user,
                expireTime: new Date(),
            },
            {
                transaction: t,
            }
        );
        await t.commit();
        res.status(201).json({
            errors: null,
            status: true,
            message: "User created successfully",
            data: {
                userId: newUser.userId,
                name: newUser.name,
                email: newUser.email,
                expireTime: newUser.expireTime,
            },
        });
    } catch (error) {
        console.log("message: " + error);
        next(new Error("controller/userController.js:setUser - " + error.message));
    }
};
 
export { setUser };