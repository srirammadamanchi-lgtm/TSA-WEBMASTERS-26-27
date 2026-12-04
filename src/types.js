// Shapes used across the site. This file is documentation only (JSDoc); nothing imports it at runtime.

/**
 * @typedef {Object} Lesson
 * @property {string} id         URL slug, unique within its module. Never rename after launch: it is the saved-progress key.
 * @property {string} title
 * @property {number} xp
 * @property {import('react').ComponentType} Component
 */

/**
 * @typedef {Object} Module
 * @property {string} id         URL slug, unique across the site
 * @property {string} title
 * @property {string} blurb
 * @property {Lesson[]} lessons
 */

/**
 * @typedef {Object} Profile
 * @property {string|null} nickname
 * @property {string} avatar
 * @property {string} favoriteModel
 * @property {number} trophies
 */

export {}
