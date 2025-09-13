const db = require('../Database/Database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = process.env;

class AuthService {
  async signup(name, email, password) {
    if (!email || !password || !name) {
      throw new Error('Nom, email et mot de passe sont requis.');
    }

    const existingAdmin = await db.Admin.findOne({ email });
    if (existingAdmin) {
      throw new Error('Cet email est déjà utilisé.');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = new db.Admin({
      name,
      email,
      password: hashedPassword
    });

    await newAdmin.save();

    return {
      message: 'Administrateur créé avec succès.'
    };
  }

  async signin(email, password) {
    if (!email || !password) {
      throw new Error('Email et mot de passe sont requis.');
    }

    const admin = await db.Admin.findOne({ email });
    if (!admin) {
      throw new Error('Email ou mot de passe incorrect.');
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      throw new Error('Email ou mot de passe incorrect.');
    }

    const token = jwt.sign(
      { id: admin._id },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    return {
      message: 'Connexion réussie.',
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      },
      token
    };
  }

  async logout() {
    // No server-side action needed; client clears token
    return { message: 'Déconnexion réussie.' };
  }

  async checkAuth(token) {
    if (!token) {
      return { isAuthenticated: false };
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      const admin = await db.Admin.findById(decoded.id).select('_id');
      if (!admin) {
        return { isAuthenticated: false };
      }
      return {
        isAuthenticated: true,
        userId: admin._id
      };
    } catch (err) {
      return { isAuthenticated: false };
    }
  }
}

module.exports = new AuthService();