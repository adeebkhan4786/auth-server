
export const getProfile = async (req, res) => {
    try {

        return res.status(200).json({
            success: true,
            message: 'User authenticated successfully',
            data: req.user
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });

    }
};
