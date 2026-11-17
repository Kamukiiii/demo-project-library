export const DEMO_INVITE_CODE = 'TRK001';

export const getDemoInviteLink = (senderName?: string) =>
  `${window.location.origin}/?deeplink=1#invite?code=${encodeURIComponent(DEMO_INVITE_CODE)}&from=invited${senderName ? `&inviter=${encodeURIComponent(senderName)}` : ''}`;
