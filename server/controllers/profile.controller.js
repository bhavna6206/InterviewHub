import User from "../models/user.model.js";



// Get User Profile
export const getProfile = async (req, res) => {

  try {

    const user = await User.findById(
      req.user._id
    );


    if (!user) {

      return res.status(404).json({

        success: false,

        message: "User not found",

      });

    }


    return res.status(200).json({

      success: true,

      profile: user,

    });


  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};





// Update User Profile
export const updateProfile = async (req, res) => {

  try {

    const {

      name,

      bio,

      avatar,

      skills,

      education,

      experience,

      resume,

    } = req.body;



    const user = await User.findById(
      req.user._id
    );



    if (!user) {

      return res.status(404).json({

        success: false,

        message: "User not found",

      });

    }



    if (name) user.name = name;


    if (bio !== undefined)
      user.bio = bio;


    if (avatar !== undefined)
      user.avatar = avatar;


    if (skills !== undefined)
      user.skills = skills;


    if (education !== undefined)
      user.education = education;


    if (experience !== undefined)
      user.experience = experience;


    if (resume !== undefined)
      user.resume = resume;




    // Calculate profile completion

    let completedFields = 0;

    const totalFields = 5;



    if (user.name)
      completedFields++;


    if (user.bio)
      completedFields++;


    if (user.skills.length > 0)
      completedFields++;


    if (user.education.length > 0)
      completedFields++;


    if (user.resume)
      completedFields++;



    user.profileCompletion =
      Math.round(
        (completedFields / totalFields) * 100
      );



    await user.save();



    return res.status(200).json({

      success: true,

      message:
        "Profile updated successfully",

      profile: user,

    });



  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};