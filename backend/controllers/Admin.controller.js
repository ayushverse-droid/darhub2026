import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../models/index.js";
import { v4 as uuidv4 } from "uuid";


const {
  User,
  UserAddress,
  UserProfile,
  UserRole,
  Drone1,
  MasterState,
  MasterDistrict,
  MasterBlock,
  SprayingOrder,
  SprayingOrderAddress
} = db;




// export const registerUser = async (req, res) => {
//   try {
//     const {
//       email,
//       password,
//       username,
//       mobile_number,
//       addresses, // Array of addresses [{lane_1, lane_2, state, district, block, village, pincode}, ...]
//       first_name,
//       last_name,
//       whatsapp_number,
//       user_image_original_filename,
//       user_image_new_filename,
//       user_image_url,
//       aadhar_number,
//       pan_card_number,
//       role_privilage_id,
//     } = req.body;

//     // Validate addresses is an array
//     if (!Array.isArray(addresses) || addresses.length === 0) {
//       return res.status(400).json({
//         message: "Addresses must be a non-empty array with proper format",
//       });
//     }

//     // Check if user already exists
//     const existingUser = await User.findOne({ where: { email } });

//     if (existingUser) {
//       return res.status(400).json({
//         message: "User already exists with this email",
//       });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Transaction to ensure consistency
//     const result = await db.sequelize.transaction(async (t) => {
//       // 1. Create User
//       const user = await User.create(
//         {
//           email,
//           password: hashedPassword,
//           username,
//           mobile_number,
//           is_superuser: false,
//           user_type: 1,
//         },
//         { transaction: t }
//       );

//       // 2. Create User Addresses
//       const addressesData = addresses.map(address => ({
//         user_id: user.id,
//         lane_1: address.lane_1,
//         lane_2: address.lane_2,
//         state: address.state,
//         district: address.district,
//         block: address.block,
//         village: address.village,
//         pincode: address.pincode,
//       }));

//       await UserAddress.bulkCreate(addressesData, { transaction: t });

//       // 3. Create User Profile
//       await UserProfile.create(
//         {
//           user_id: user.id,
//           first_name,
//           last_name,
//           whatsapp_number,
//           user_image_original_filename,
//           user_image_new_filename,
//           user_image_url,
//           aadhar_number,
//           pan_card_number,
//         },
//         { transaction: t }
//       );

//       // 4. Assign Role
//       await UserRole.create(
//         {
//           user_id: user.id,
//           role_privilage_id,
//         },
//         { transaction: t }
//       );

//       return user;
//     });

//     const user = result;

//     // Generate JWT token
//     const token = jwt.sign(
//       { userId: user.id, email: user.email },
//       process.env.JWT_SECRET,
//       { expiresIn: "3d" }
//     );

//     return res.status(201).json({
//       message: "User registered successfully",
//       user_id: user.id,
//       token,
//     });

//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({
//       message: "Registration failed",
//       error: error.message,
//     });
//   }
// };


export const registerUser = async (req, res) => {
  try {
    // -----------------------------
    // 1. Parse ADDRESSES from FormData
    // -----------------------------
    let addresses = [];
    try {
      addresses = JSON.parse(req.body.addresses); // React sends JSON string
      if (!Array.isArray(addresses) || addresses.length === 0) {
        return res.status(400).json({
          message: "Addresses must be a non-empty array",
        });
      }
    } catch (err) {
      return res.status(400).json({
        message: "Invalid addresses format. Must be JSON string.",
      });
    }

    // -----------------------------
    // 2. Extract all other fields
    // -----------------------------
    const {
      email,
      password,
      username,
      mobile_number,
      first_name,
      last_name,
      whatsapp_number,
      aadhar_number,
      pan_card_number,
      role_privilage_id,
    } = req.body;

    // -----------------------------
    // 3. Handle file uploaded by Multer
    // -----------------------------
    let user_image_original_filename = null;
    let user_image_url = null; // You can change later for Cloudinary

    if (req.file) {
      user_image_original_filename = req.file.originalname;

      // For now, just using a TEMP URL
      // Later you can upload to Cloudinary and set secure_url
      user_image_url = "TEMP_IMAGE_URL_UPLOADED_LATER";
    }

    // -----------------------------
    // 4. Check existing user
    // -----------------------------
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists with this email",
      });
    }

    // -----------------------------
    // 5. Hash Password
    // -----------------------------
    const hashedPassword = await bcrypt.hash(password, 10);

    // -----------------------------
    // 6. Transaction Starts
    // -----------------------------
    const user = await db.sequelize.transaction(async (t) => {
      // Create main User
      const newUser = await User.create(
        {
          email,
          password: hashedPassword,
          username,
          mobile_number,
          is_superuser: false,
          user_type: 1,
        },
        { transaction: t }
      );

      // Create Address Records
      const formattedAddresses = addresses.map((address) => ({
        user_id: newUser.id,
        lane_1: address.lane_1,
        lane_2: address.lane_2,
        state: address.state,
        district: address.district,
        block: address.block,
        village: address.village,
        pincode: address.pincode,
      }));

      await UserAddress.bulkCreate(formattedAddresses, {
        transaction: t,
      });

      // Create User Profile
      await UserProfile.create(
        {
          user_id: newUser.id,
          first_name,
          last_name,
          whatsapp_number,
          user_image_original_filename,
          user_image_url,
          aadhar_number,
          pan_card_number,
        },
        { transaction: t }
      );

      // Assign Role
      await UserRole.create(
        {
          user_id: newUser.id,
          role_privilage_id,
        },
        { transaction: t }
      );

      return newUser;
    });

    // -----------------------------
    // 7. Generate JWT Token
    // -----------------------------
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    );

    return res.status(201).json({
      message: "User registered successfully",
      user_id: user.id,
      token,
    });

  } catch (error) {
    console.error("🔥 REGISTRATION ERROR:", error);
    return res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};






export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Find user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // 3. Generate Access Token
    const accessToken = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    );

    // 4. Generate Refresh Token (stateless, not stored in DB)
    const refreshToken = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" }
    );

    // 5. Send tokens to client
    res.json({
      message: "Login successful",
      token: accessToken,
      refreshToken: refreshToken,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      },
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};





// export const updateUserProfile = async (req, res) => {
//   const t = await db.sequelize.transaction();
//   try {
//     const { userId } = req.params; // user id from URL
//     const {
//       password,
//       username,
//       mobile_number,
//       state,
//       district,
//       block,
//       village,
//       address1,
//       address2,
//       pincodde,
//       first_name,
//       last_name,
//       whatsapp_number,
//       user_image_original_filename,
//       user_image_new_filename,
//       user_image_url,
//       aadhar_number,
//       pan_card_number,
//       role_privilage_id,
//     } = req.body;

//     // Fetch user first
//     const user = await User.findByPk(userId, { transaction: t });
//     if (!user) {
//       await t.rollback();
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Update User (email cannot be changed!)
//     if (password) {
//       user.password = await bcrypt.hash(password, 10);
//     }
//     if (username) user.username = username;
//     if (mobile_number) user.mobile_number = mobile_number;
//     user.modified_by = userId
//     user.modified_on = new Date().toISOString();

//     await user.save({ transaction: t });

//     // Update Address
//     const userAddress = await UserAddress.findOne({ where: { user_id: userId } });
//     if (userAddress) {
//       await userAddress.update(
//         { state, district, block, village, address1, address2, pincodde },
//         { transaction: t }
//       );
//     }

//     // Update Profile
//     const userProfile = await UserProfile.findOne({ where: { user_id: userId } });
//     if (userProfile) {
//       await userProfile.update(
//         {
//           first_name,
//           last_name,
//           whatsapp_number,
//           user_image_original_filename,
//           user_image_new_filename,
//           user_image_url,
//           aadhar_number,
//           pan_card_number,
//         },
//         { transaction: t }
//       );
//     }

//     // Update Role
//     const userRole = await UserRole.findOne({ where: { user_id: userId } });
//     if (userRole && role_privilage_id) {
//       await userRole.update({ role_privilage_id }, { transaction: t });
//     }

//     await t.commit();

//     return res.status(200).json({ message: "Profile updated successfully" });
//   } catch (error) {
//     await t.rollback();
//     console.error(error);
//     return res.status(500).json({ message: "Profile update failed", error: error.message });
//   }
// };

export const updateUserProfile = async (req, res) => {
  try {
    const {
      user_id, // required
      email,
      password,
      username,
      mobile_number,
      addresses, // optional array
      first_name,
      last_name,
      whatsapp_number,
      user_image_original_filename,
      user_image_new_filename,
      user_image_url,
      aadhar_number,
      pan_card_number,
      role_id,
    } = req.body;

    if (!user_id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await User.findByPk(user_id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Hash password only if provided
    let hashedPassword = user.password;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    await db.sequelize.transaction(async (t) => {
      // 1. Update User basic info
      await user.update(
        {
          email,
          password: hashedPassword,
          username,
          mobile_number,
        },
        { transaction: t }
      );

      // 2. Update addresses only if provided
      if (Array.isArray(addresses) && addresses.length > 0) {
        await UserAddress.destroy({ where: { user_id }, transaction: t });

        const newAddresses = addresses.map((address) => ({
          user_id,
          lane_1: address.lane_1,
          lane_2: address.lane_2,
          state: address.state,
          district: address.district,
          block: address.block,
          village: address.village,
          pincode: address.pincode,
        }));

        await UserAddress.bulkCreate(newAddresses, { transaction: t });
      }

      // 3. Update or Create User Profile
      const existingProfile = await UserProfile.findOne({
        where: { user_id },
        transaction: t,
      });

      if (existingProfile) {
        await existingProfile.update(
          {
            first_name,
            last_name,
            whatsapp_number,
            user_image_original_filename,
            user_image_new_filename,
            user_image_url,
            aadhar_number,
            pan_card_number,
          },
          { transaction: t }
        );
      } else {
        await UserProfile.create(
          {
            user_id,
            first_name,
            last_name,
            whatsapp_number,
            user_image_original_filename,
            user_image_new_filename,
            user_image_url,
            aadhar_number,
            pan_card_number,
          },
          { transaction: t }
        );
      }

      // 4. Update or Create Role
      const existingRole = await UserRole.findOne({
        where: { user_id },
        transaction: t,
      });

      if (existingRole) {
        await existingRole.update({ role_id }, { transaction: t });
      } else {
        await UserRole.create({ user_id, role_id }, { transaction: t });
      }
    });

    return res.status(200).json({
      message: "User updated successfully",
      user_id,
    });
  } catch (error) {
    console.error("Update Error:", error);
    return res.status(500).json({
      message: "User update failed",
      error: error.message,
    });
  }
};


export const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    // 1. Find user
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2. Delete user
    await user.destroy();

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Delete user error:", error);
    res.status(500).json({ message: "Failed to delete user", error: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { user_id } = req.params; // get user_id from route params

    if (!user_id) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    // ----------------- Fetch user -----------------
    const user = await User.findOne({
      where: { id: user_id },
      attributes: ["id", "email", "username", "mobile_number"],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ----------------- Fetch related details -----------------
    const profile = await UserProfile.findOne({
      where: { user_id },
      attributes: [
        "first_name",
        "last_name",
        "whatsapp_number",
        "user_image_url",
        "aadhar_number",
        "pan_card_number",
        "user_id",
      ],
    });

    const addressesRaw = await UserAddress.findAll({
      where: { user_id },
      attributes: [
        "lane_1",
        "lane_2",
        "state",
        "district",
        "block",
        "village",
        "pincode",
        "user_id",
      ],
    });

    const role = await UserRole.findOne({
      where: { user_id },
      attributes: ["role_id", "user_id"],
    });

    // ----------------- Manually merge address with master tables -----------------
    const addresses = [];
    for (const addr of addressesRaw) {
      const plainAddr = addr.get({ plain: true });

      // Fetch state name
      let stateName = null;
      if (plainAddr.state) {
        const stateData = await MasterState.findOne({
          where: { id: plainAddr.state },
          attributes: ["state_name"], // Change column name if different
        });
        stateName = stateData?.state_name || null;
      }

      // Fetch district name
      let districtName = null;
      if (plainAddr.district) {
        const districtData = await MasterDistrict.findOne({
          where: { id: plainAddr.district },
          attributes: ["district_name"], // Change column name if different
        });
        districtName = districtData?.district_name || null;
      }

      // Fetch block name
      let blockName = null;
      if (plainAddr.block) {
        const blockData = await MasterBlock.findOne({
          where: { id: plainAddr.block },
          attributes: ["block_name"], // Change column name if different
        });
        blockName = blockData?.block_name || null;
      }

      addresses.push({
        ...plainAddr,
        state_name: stateName,
        district_name: districtName,
        block_name: blockName,
      });
    }

    // ----------------- Final Merged Data -----------------
    const userData = {
      user_id: user.id,
      email: user.email,
      username: user.username,
      mobile_number: user.mobile_number,
      profile: profile || {},
      address: addresses,
      role: role || {},
    };

    // ----------------- Final Response -----------------
    return res.json({
      success: true,
      data: userData,
    });
  } catch (error) {
    console.error("GetUser Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching user",
      error: error.message,
    });
  }
};





// export const filterUsers = async (req, res) => {
//   try {
//     const filters = { ...req.body };

//     // ----------------- Extract sorting -----------------
//     let { order_by, order_type } = filters;
//     delete filters.order_by;
//     delete filters.order_type;

//     // ----------------- Define allowed fields -----------------
//     const userFields = ["email", "username", "mobile_number"];
//     const profileFields = ["first_name", "last_name", "whatsapp_number", "user_image_url", "aadhar_number", "pan_card_number"];
//     const addressFields = ["lane_1", "lane_2", "state", "district", "block", "village", "pincode"];
//     const roleFields = ["role_id"];

//     // ----------------- Split filters by table -----------------
//     const userFilter = {};
//     const profileFilter = {};
//     const addressFilter = {};
//     const roleFilter = {};

//     for (const [key, value] of Object.entries(filters)) {
//       if (userFields.includes(key)) userFilter[key] = value;
//       else if (profileFields.includes(key)) profileFilter[key] = value;
//       else if (addressFields.includes(key)) addressFilter[key] = value;
//       else if (roleFields.includes(key)) roleFilter[key] = value;
//     }

//     let userIds = null;

//     // ----------------- Apply filters on each table -----------------
//     if (Object.keys(userFilter).length > 0) {
//       const users = await User.findAll({ where: userFilter });
//       const ids = users.map(u => u.id);
//       userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
//     }

//     if (Object.keys(profileFilter).length > 0) {
//       const profiles = await UserProfile.findAll({ where: profileFilter });
//       const ids = profiles.map(p => p.user_id);
//       userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
//     }

//     if (Object.keys(addressFilter).length > 0) {
//       const addresses = await UserAddress.findAll({ where: addressFilter });
//       const ids = addresses.map(a => a.user_id);
//       userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
//     }

//     if (Object.keys(roleFilter).length > 0) {
//       const roles = await UserRole.findAll({ where: roleFilter });
//       const ids = roles.map(r => r.user_id);
//       userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
//     }

//     // ----------------- Fetch all details -----------------
//     let users, profiles, addresses, roles;

//     if (userIds === null) {
//       // No filters → fetch everything
//       users = await User.findAll();
//       profiles = await UserProfile.findAll();
//       addresses = await UserAddress.findAll();
//       roles = await UserRole.findAll();
//     } else if (userIds.length === 0) {
//       return res.json({ success: true, count: 0, data: [] });
//     } else {
//       users = await User.findAll({ where: { id: userIds } });
//       profiles = await UserProfile.findAll({ where: { user_id: userIds } });
//       addresses = await UserAddress.findAll({ where: { user_id: userIds } });
//       roles = await UserRole.findAll({ where: { user_id: userIds } });
//     }

//     // ----------------- Merge data -----------------
//     let mergedUsers = users.map(user => {
//       const profile = profiles.find(p => p.user_id === user.id) || null;
//       const address = addresses.find(a => a.user_id === user.id) || null;
//       const role = roles.find(r => r.user_id === user.id) || null;

//       return {
//         user_id: user.id,
//         email: user.email,
//         username: user.username,
//         mobile_number: user.mobile_number,
//         profile,
//         address,
//         role
//       };
//     });

//     // ----------------- Apply sorting (common for all cases) -----------------
//     if (order_by) {
//       const type = order_type && order_type.toLowerCase() === "desc" ? -1 : 1;

//       mergedUsers.sort((a, b) => {
//         const getValue = (obj, key) => {
//           if (!key.includes(".")) return obj[key];
//           return key.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
//         };

//         const aVal = getValue(a, order_by);
//         const bVal = getValue(b, order_by);

//         if (aVal === undefined) return 1 * type;
//         if (bVal === undefined) return -1 * type;
//         if (aVal < bVal) return -1 * type;
//         if (aVal > bVal) return 1 * type;
//         return 0;
//       });
//     }

//     // ----------------- Final Response -----------------
//     return res.json({
//       success: true,
//       count: mergedUsers.length,
//       data: mergedUsers
//     });

//   } catch (error) {
//     console.error("Filter Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error filtering users",
//       error: error.message
//     });
//   }
// };


// export const filterUsers = async (req, res) => {
//   try {
//     const filters = { ...req.body };

//     // ----------------- Extract sorting & pagination -----------------
//     let { order_by, order_type, page, page_size } = filters;
//     delete filters.order_by;
//     delete filters.order_type;
//     delete filters.page;
//     delete filters.page_size;

//     page = page && page > 0 ? parseInt(page) : 1;
//     page_size = page_size && page_size > 0 ? parseInt(page_size) : 10;

//     // ----------------- Define allowed fields -----------------
//     const userFields = ["email", "username", "mobile_number"];
//     const profileFields = ["first_name", "last_name", "whatsapp_number", "user_image_url", "aadhar_number", "pan_card_number"];
//     const addressFields = ["lane_1", "lane_2", "state", "district", "block", "village", "pincode"];
//     const roleFields = ["role_id"];

//     // ----------------- Split filters by table -----------------
//     const userFilter = {};
//     const profileFilter = {};
//     const addressFilter = {};
//     const roleFilter = {};

//     for (const [key, value] of Object.entries(filters)) {
//       if (userFields.includes(key)) userFilter[key] = value;
//       else if (profileFields.includes(key)) profileFilter[key] = value;
//       else if (addressFields.includes(key)) addressFilter[key] = value;
//       else if (roleFields.includes(key)) roleFilter[key] = value;
//     }

//     let userIds = null;

//     // ----------------- Apply filters on each table -----------------
//     if (Object.keys(userFilter).length > 0) {
//       const users = await User.findAll({ where: userFilter });
//       const ids = users.map(u => u.id);
//       userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
//     }

//     if (Object.keys(profileFilter).length > 0) {
//       const profiles = await UserProfile.findAll({ where: profileFilter });
//       const ids = profiles.map(p => p.user_id);
//       userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
//     }

//     if (Object.keys(addressFilter).length > 0) {
//       const addresses = await UserAddress.findAll({ where: addressFilter });
//       const ids = addresses.map(a => a.user_id);
//       userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
//     }

//     if (Object.keys(roleFilter).length > 0) {
//       const roles = await UserRole.findAll({ where: roleFilter });
//       const ids = roles.map(r => r.user_id);
//       userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
//     }

//     // ----------------- Fetch all details -----------------
//     let users, profiles, addresses, roles;

//     if (userIds === null) {
//       // No filters → fetch everything
//       users = await User.findAll();
//       profiles = await UserProfile.findAll();
//       addresses = await UserAddress.findAll();
//       roles = await UserRole.findAll();
//     } else if (userIds.length === 0) {
//       return res.json({ success: true, count: 0, data: [] });
//     } else {
//       users = await User.findAll({ where: { id: userIds } });
//       profiles = await UserProfile.findAll({ where: { user_id: userIds } });
//       addresses = await UserAddress.findAll({ where: { user_id: userIds } });
//       roles = await UserRole.findAll({ where: { user_id: userIds } });
//     }

//     // ----------------- Merge data -----------------
//     let mergedUsers = users.map(user => {
//       const profile = profiles.find(p => p.user_id === user.id) || null;
//       const address = addresses.find(a => a.user_id === user.id) || null;
//       const role = roles.find(r => r.user_id === user.id) || null;

//       return {
//         user_id: user.id,
//         email: user.email,
//         username: user.username,
//         mobile_number: user.mobile_number,
//         profile,
//         address,
//         role
//       };
//     });

//     // ----------------- Apply sorting -----------------
//     if (order_by) {
//       const type = order_type && order_type.toLowerCase() === "desc" ? -1 : 1;

//       mergedUsers.sort((a, b) => {
//         const getValue = (obj, key) => {
//           if (!key.includes(".")) return obj[key];
//           return key.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
//         };

//         const aVal = getValue(a, order_by);
//         const bVal = getValue(b, order_by);

//         if (aVal === undefined) return 1 * type;
//         if (bVal === undefined) return -1 * type;
//         if (aVal < bVal) return -1 * type;
//         if (aVal > bVal) return 1 * type;
//         return 0;
//       });
//     }

//     // ----------------- Apply pagination -----------------
//     const totalRecords = mergedUsers.length;
//     const startIndex = (page - 1) * page_size;
//     const endIndex = startIndex + page_size;
//     const paginatedUsers = mergedUsers.slice(startIndex, endIndex);

//     // ----------------- Final Response -----------------
//     return res.json({
//       success: true,
//       total: totalRecords,
//       page,
//       page_size,
//       count: paginatedUsers.length,
//       data: paginatedUsers
//     });

//   } catch (error) {
//     console.error("Filter Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error filtering users",
//       error: error.message
//     });
//   }
// };


export const filterUsers = async (req, res) => {
  try {
    const filters = { ...req.body };

    // ----------------- Extract sorting & pagination -----------------
    let { order_by, order_type, page, page_size } = filters;
    delete filters.order_by;
    delete filters.order_type;
    delete filters.page;
    delete filters.page_size;

    page = page && page > 0 ? parseInt(page) : 1;
    page_size = page_size && page_size > 0 ? parseInt(page_size) : 10;

    // ----------------- Define allowed fields -----------------
    const userFields = ["email", "username", "mobile_number"];
    const profileFields = ["first_name", "last_name", "whatsapp_number", "user_image_url", "aadhar_number", "pan_card_number"];
    const addressFields = ["lane_1", "lane_2", "state", "district", "block", "village", "pincode"];
    const roleFields = ["role_id"];

    // ----------------- Split filters by table -----------------
    const userFilter = {};
    const profileFilter = {};
    const addressFilter = {};
    const roleFilter = {};

    for (const [key, value] of Object.entries(filters)) {
      if (userFields.includes(key)) userFilter[key] = value;
      else if (profileFields.includes(key)) profileFilter[key] = value;
      else if (addressFields.includes(key)) addressFilter[key] = value;
      else if (roleFields.includes(key)) roleFilter[key] = value;
    }

    let userIds = null;

    // ----------------- Apply filters on each table -----------------
    if (Object.keys(userFilter).length > 0) {
      const users = await User.findAll({ where: userFilter, attributes: ["id"] });
      const ids = users.map(u => u.id);
      userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
    }

    if (Object.keys(profileFilter).length > 0) {
      const profiles = await UserProfile.findAll({ where: profileFilter, attributes: ["user_id"] });
      const ids = profiles.map(p => p.user_id);
      userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
    }

    if (Object.keys(addressFilter).length > 0) {
      const addresses = await UserAddress.findAll({ where: addressFilter, attributes: ["user_id"] });
      const ids = addresses.map(a => a.user_id);
      userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
    }

    if (Object.keys(roleFilter).length > 0) {
      const roles = await UserRole.findAll({ where: roleFilter, attributes: ["user_id"] });
      const ids = roles.map(r => r.user_id);
      userIds = userIds === null ? ids : userIds.filter(id => ids.includes(id));
    }

    // ----------------- Fetch all details -----------------
    let users, profiles, addresses, roles;

    if (userIds === null) {
      users = await User.findAll({ attributes: ["id", "email", "username", "mobile_number"] });
      profiles = await UserProfile.findAll({ attributes: profileFields.concat(["user_id"]) });
      addresses = await UserAddress.findAll({ attributes: addressFields.concat(["user_id"]) });
      roles = await UserRole.findAll({ attributes: roleFields.concat(["user_id"]) });
    } else if (userIds.length === 0) {
      return res.json({ success: true, count: 0, data: [] });
    } else {
      users = await User.findAll({ where: { id: userIds }, attributes: ["id", "email", "username", "mobile_number"] });
      profiles = await UserProfile.findAll({ where: { user_id: userIds }, attributes: profileFields.concat(["user_id"]) });
      addresses = await UserAddress.findAll({ where: { user_id: userIds }, attributes: addressFields.concat(["user_id"]) });
      roles = await UserRole.findAll({ where: { user_id: userIds }, attributes: roleFields.concat(["user_id"]) });
    }



    // ----------------- Merge data -----------------
    let mergedUsers = users.map(user => {
      const profile = profiles.find(p => p.user_id === user.id) || {};
      const address = addresses.filter(a => a.user_id === user.id) || [];
      const role = roles.find(r => r.user_id === user.id) || {};

      

      return {
        user_id: user.id,
        email: user.email,
        username: user.username,
        mobile_number: user.mobile_number,
        profile,
        address,
        role
      };
    });

    // ----------------- Apply sorting -----------------
    if (order_by) {
      const type = order_type && order_type.toLowerCase() === "desc" ? -1 : 1;

      mergedUsers.sort((a, b) => {
        const getValue = (obj, key) => {
          if (!key.includes(".")) return obj[key];
          return key.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
        };

        const aVal = getValue(a, order_by);
        const bVal = getValue(b, order_by);

        if (aVal === undefined) return 1 * type;
        if (bVal === undefined) return -1 * type;
        if (aVal < bVal) return -1 * type;
        if (aVal > bVal) return 1 * type;
        return 0;
      });
    }

    // ----------------- Apply pagination -----------------
    const totalRecords = mergedUsers.length;
    const startIndex = (page - 1) * page_size;
    const endIndex = startIndex + page_size;
    const paginatedUsers = mergedUsers.slice(startIndex, endIndex);

    // ----------------- Final Response -----------------
    return res.json({
      success: true,
      total: totalRecords,
      page,
      page_size,
      count: paginatedUsers.length,
      data: paginatedUsers
    });

  } catch (error) {
    console.error("Filter Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error filtering users",
      error: error.message
    });
  }
};



export const refreshAccessToken = (req, res) => {
  const { token } = req.body; // refresh token from client

  try {
    // Verify the refresh token using the secret
    const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

    // Optionally check if user exists
    // const user = await User.findOne({ where: { id: payload.id } });

    // Generate new access token
    const newAccessToken = jwt.sign(
      { id: payload.id, email: payload.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Access token refreshed",
      token: newAccessToken,
    });

  } catch (error) {
    console.error("Refresh token error:", error);
    return res.status(403).json({ message: "Invalid or expired refresh token" });
  }
};


export const getDroneByIds = async (req, res) => {
  try {
    const { id } = req.params;

    // Basic validation
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Drone ID is required"
      });
    }

    // Fetch basic drone details
    const drone = await Drone1.findByPk(id, {
      attributes: { exclude: ["createdAt", "updatedAt"] }
    });

    if (!drone) {
      return res.status(404).json({
        success: false,
        message: "Drone not found"
      });
    }

    // Fetch and enrich with arms data
    const droneArms = await DroneArms.findAll({
      where: { drone_id: id },
      attributes: ["arms_id", "arms_qty"],
      raw: true
    });

    const arms = await Promise.all(droneArms.map(async (arm) => {
      const masterArm = await MasterArms.findOne({
        where: { id: arm.arms_id },
        attributes: ["id", "name"],
        raw: true
      });

      return {
        master_arm_id: arm.arms_id,
        qty: arm.arms_qty,
        master_arm_name: masterArm ? masterArm.name : null
      };
    }));

    // Fetch and enrich with battery data
    const droneBatteries = await DroneBattery.findAll({
      where: { drone_id: id },
      attributes: ["battery_id", "battery_qty"],
      raw: true
    });

    const batteries = await Promise.all(droneBatteries.map(async (battery) => {
      const masterBattery = await MasterBattery.findOne({
        where: { id: battery.battery_id },
        attributes: ["id", "name", "brand_name", "capacity", "cell_number"],
        raw: true
      });

      return {
        master_battery_id: battery.battery_id,
        qty: battery.battery_qty,
        master_battery_name: masterBattery ? masterBattery.name : null,
        brand_name: masterBattery ? masterBattery.brand_name : null,
        capacity: masterBattery ? masterBattery.capacity : null,
        cell_number: masterBattery ? masterBattery.cell_number : null
      };
    }));

    // Fetch and enrich with charger data
    const droneChargers = await DroneCharger.findAll({
      where: { drone_id: id },
      attributes: ["charger_id", "is_charger_cable", "ischarger_pcable"],
      raw: true
    });

    const chargers = await Promise.all(droneChargers.map(async (charger) => {
      const masterCharger = await MasterCharger.findOne({
        where: { id: charger.charger_id },
        attributes: ["id", "name", "brand_name", "desc"],
        raw: true
      });

      return {
        master_charger_id: charger.charger_id,
        master_charger_name: masterCharger ? masterCharger.name : null,
        brand_name: masterCharger ? masterCharger.brand_name : null,
        description: masterCharger ? masterCharger.desc : null,
        is_charger_cable: charger.is_charger_cable,
        ischarger_pcable: charger.ischarger_pcable
      };
    }));

    // Fetch and enrich with controller data
    const droneControllers = await DroneController.findAll({
      where: { drone_id: id },
      attributes: ["id", "transmitter_id", "receiver_id"],
      raw: true
    });

    const controllers = await Promise.all(droneControllers.map(async (controller) => {
      const transmitter = await MasterTransmitter.findOne({
        where: { id: controller.transmitter_id },
        attributes: ["id", "name", "brand_name", "transmitter_type", "desc"],
        raw: true
      });

      const receiver = await MasterReceiver.findOne({
        where: { id: controller.receiver_id },
        attributes: ["id", "name", "brand_name", "receiver_type", "desc"],
        raw: true
      });

      return {
        controller_id: controller.id,
        transmitter_id: controller.transmitter_id,
        transmitter_name: transmitter ? transmitter.name : null,
        transmitter_brand_name: transmitter ? transmitter.brand_name : null,
        transmitter_type: transmitter ? transmitter.transmitter_type : null,
        transmitter_description: transmitter ? transmitter.desc : null,
        receiver_id: controller.receiver_id,
        receiver_name: receiver ? receiver.name : null,
        receiver_brand_name: receiver ? receiver.brand_name : null,
        receiver_type: receiver ? receiver.receiver_type : null,
        receiver_description: receiver ? receiver.desc : null
      };
    }));

    // Fetch and enrich with landing gear data
    const droneLandingGears = await DroneLandingGear.findAll({
      where: { drone_id: id },
      attributes: ["landing_gear_id"],
      raw: true
    });

    const landing_gears = await Promise.all(droneLandingGears.map(async (gear) => {
      const masterGear = await MasterLandingGear.findOne({
        where: { id: gear.landing_gear_id },
        attributes: ["id", "name", "brand_name", "desc"],
        raw: true
      });

      return {
        master_landing_gear_id: gear.landing_gear_id,
        master_landing_gear_name: masterGear ? masterGear.name : null,
        brand_name: masterGear ? masterGear.brand_name : null,
        description: masterGear ? masterGear.desc : null
      };
    }));

    // Fetch and enrich with motor data
    const droneMotors = await DroneMotor.findAll({
      where: { drone_id: id },
      attributes: ["motor_id", "motor_qty"],
      raw: true
    });

    const motors = await Promise.all(droneMotors.map(async (motor) => {
      const masterMotor = await MasterMotor.findOne({
        where: { id: motor.motor_id },
        attributes: ["id", "name", "brand_name", "desc"],
        raw: true
      });

      return {
        master_motor_id: motor.motor_id,
        motor_qty: motor.motor_qty,
        master_motor_name: masterMotor ? masterMotor.name : null,
        brand_name: masterMotor ? masterMotor.brand_name : null,
        description: masterMotor ? masterMotor.desc : null
      };
    }));

    // Combine all data
    const enrichedDrone = {
      ...drone.dataValues,
      arms,
      batteries,
      chargers,
      controllers,
      landing_gears,
      motors
    };

    return res.status(200).json({
      success: true,
      data: enrichedDrone
    });

  } catch (error) {
    console.error("Error fetching drone:", error);
    return res.status(500).json({
      success: false,
      message: `Internal server error: ${error}`
    });
  }
};


// export const updateOrder = async (req, res) => {
//   try {
//     const {
//       booking_id,       // Required
//       order_status,
//       is_paid,
//       transcation_id,
//       start_date,
//       end_date,
//       num_of_days,
//       crop_type_id,
//       land_in_acers,
//       price,
//       tax,
//       total_price,
//       cupon_id,
//       discount,
//       user_id,
//       address           // Optional object
//     } = req.body;

//     if (!booking_id) {
//       return res.status(400).json({ message: "booking_id is required" });
//     }

//     // Find order
//     const order = await SprayingOrder.findOne({ where: { booking_id } });
//     if (!order) return res.status(404).json({ message: "Order not found" });

//     // Update order
//     await order.update({
//       start_date: start_date || order.start_date,
//       end_date: end_date || order.end_date,
//       num_of_days: num_of_days || order.num_of_days,
//       crop_type_id: crop_type_id || order.crop_type_id,
//       land_in_acers: land_in_acers || order.land_in_acers,
//       price: price || order.price,
//       tax: tax || order.tax,
//       total_price: total_price || order.total_price,
//       cupon_id: cupon_id || order.cupon_id,
//       discount: discount || order.discount,
//       user_id: user_id || order.user_id,
//       order_status: order_status || order.order_status,
//       is_paid: is_paid !== undefined ? is_paid : order.is_paid,
//       transcation_id: transcation_id || order.transcation_id,
//     });

//     // Update or create address
//     if (address) {
//       const existingAddress = await SprayingOrderAddress.findOne({ where: { order_id: booking_id } });

//       if (existingAddress) {
//         // Update existing address
//         await existingAddress.update({
//           state: address.state || existingAddress.state,
//           district: address.district || existingAddress.district,
//           block: address.block || existingAddress.block,
//           village: address.village || existingAddress.village,
//           address1: address.address1 || existingAddress.address1,
//           address2: address.address2 || existingAddress.address2,
//         });
//       } else {
//         // Create new address
//         await SprayingOrderAddress.create({
//           order_id: booking_id,
//           state: address.state,
//           district: address.district,
//           block: address.block,
//           village: address.village,
//           address1: address.address1,
//           address2: address.address2,
//         });
//       }
//     }

//     res.status(200).json({ message: "Order and address updated successfully" });

//   } catch (error) {
//     console.error("Error updating order:", error);
//     res.status(500).json({ error: error.message });
//   }
// };



export const createOrder = async (req, res) => {
  try {
    const {
      start_date,
      end_date,
      num_of_days,
      crop_type_id,
      land_in_acers,
      price,
      tax,
      total_price,
      cupon_id,
      discount,
      user_id,
      address,
    } = req.body;

    if (!start_date  || !crop_type_id || !land_in_acers || !user_id) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // 🔥 IST TIME FIX
    const nowISTString = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
    });
    const createdOnIST = new Date(nowISTString);

    // Generate unique booking_id
    const bookingId = uuidv4();

    // Create order
    const order = await SprayingOrder.create({
      booking_id: bookingId,
      start_date,
      end_date,
      num_of_days,
      crop_type_id,
      land_in_acers,
      price,
      tax,
      total_price,
      cupon_id:13,
      discount,
      user_id,
      order_status: "Pending",
      is_paid: false,
      transcation_id: null,

      // 🔥 IST timestamp
      created_on: createdOnIST,

      // 🔥 IMPORTANT FIX
      created_by: user_id,
    });

    // Create order address
    if (address) {
      await SprayingOrderAddress.create({
        order_id: bookingId,
        state: address.state,
        district: address.district,
        block: address.block,
        village: address.village,
        address1: address.address1,
        address2: address.address2,
      });
    }

    return res.status(201).json({
      message: "Order and address created successfully",
      booking_id: bookingId,
    });

  } catch (error) {
    console.error("CREATE ORDER ERROR:", error);
    return res.status(500).json({ error: error.message });
  }
};

