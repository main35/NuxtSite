import type { NavLink } from ':/navLink'

export const HomeNavLink: NavLink = {
  link: '/',
  text: 'pages.home',
  icon: 'solar:home-angle-line-duotone',
  tint: '#7e74ff',
}

export const LinksNavLink: NavLink = {
  link: '/links',
  text: 'pages.links',
  icon: 'solar:link-minimalistic-2-line-duotone',
  tint: '#8958eb',
}

export const WorkNavLink: NavLink = {
  link: '/work',
  text: 'pages.work',
  icon: 'solar:folder-open-line-duotone',
  tint: '#5aa6ff',
}

export const ExtrasNavLink: NavLink = {
  link: '/extras',
  text: 'pages.extras',
  icon: 'solar:layers-minimalistic-line-duotone',
  tint: '#ffca62',
}

export const CreatorsNavLink: NavLink = {
  link: '/creator',
  text: 'navbar.launchers.creators',
  icon: 'solar:pen-new-square-line-duotone',
  tint: '#d877af',
}

export const PlaylistsNavLink: NavLink = {
  link: '/playlists',
  text: '',
  icon: 'solar:music-notes-line-duotone',
  tint: '#c95d68',
}

export const NavLinks: NavLink[] = [ LinksNavLink, WorkNavLink, ExtrasNavLink ]
