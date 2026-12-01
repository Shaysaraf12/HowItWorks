import * as userService from '../services/user.service.js';

export async function listUsers(req, res) {
  // Personal details must not stay in the browser cache after logging out.
  res.set('Cache-Control', 'no-store');
  res.json({ data: await userService.listUsers() });
}

export async function completeGuide(req, res) {
  res.json({ data: await userService.completeGuide(res.locals.user._id, req.params.slug) });
}
