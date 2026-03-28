import WebApp from '@twa-dev/sdk';

export function initTelegram() {
  try {
    WebApp.ready();
    WebApp.expand();
    WebApp.enableClosingConfirmation();
  } catch {
    console.log('Running outside Telegram');
  }
}

export function getTelegramUser() {
  try {
    const user = WebApp.initDataUnsafe?.user;
    return user
      ? {
          id: user.id,
          firstName: user.first_name,
          lastName: user.last_name,
          username: user.username,
          languageCode: user.language_code,
        }
      : null;
  } catch {
    return null;
  }
}

export function getTelegramTheme(): 'light' | 'dark' {
  try {
    return WebApp.colorScheme || 'light';
  } catch {
    return 'light';
  }
}

export function hapticFeedback(type: 'impact' | 'notification' | 'selection' = 'impact') {
  try {
    if (type === 'impact') {
      WebApp.HapticFeedback.impactOccurred('light');
    } else if (type === 'notification') {
      WebApp.HapticFeedback.notificationOccurred('success');
    } else {
      WebApp.HapticFeedback.selectionChanged();
    }
  } catch {
    // Not in Telegram
  }
}

export function showBackButton(show: boolean) {
  try {
    if (show) {
      WebApp.BackButton.show();
    } else {
      WebApp.BackButton.hide();
    }
  } catch {
    // Not in Telegram
  }
}

export function onBackButtonClick(callback: () => void) {
  try {
    WebApp.BackButton.onClick(callback);
    return () => WebApp.BackButton.offClick(callback);
  } catch {
    return () => {};
  }
}
