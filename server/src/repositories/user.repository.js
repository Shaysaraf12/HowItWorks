import { User } from '../models/user.model.js';

export function findByEmail(email) {
  return User.findOne({ email }).lean();
}

export function findAll() {
  return User.find().select('-passwordHash').sort('-createdAt').lean();
}

export function findById(id) {
  return User.findById(id).lean();
}

export async function create(user) {
  return (await User.create(user)).toObject();
}

export function addCompletedGuide(id, slug) {
  return User.findByIdAndUpdate(
    id,
    { $addToSet: { completedGuides: slug } },
    { returnDocument: 'after' },
  ).lean();
}

export function removeCompletedGuideFromAll(slug) {
  return User.updateMany({ completedGuides: slug }, { $pull: { completedGuides: slug } });
}

export function setRole(email, role) {
  return User.findOneAndUpdate({ email }, { role }, { returnDocument: 'after' }).lean();
}
