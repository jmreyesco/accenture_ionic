import { Injectable } from '@angular/core';

import { RemoteConfig, getValue, fetchAndActivate } from '@angular/fire/remote-config';


@Injectable({ providedIn: 'root' })
export class FeatureFlagService {

  constructor(private remoteConfig: RemoteConfig) {
    remoteConfig.settings = {
      minimumFetchIntervalMillis: 3600000,
      fetchTimeoutMillis: 60000
    };
  }

  async load(): Promise<void> {
    await fetchAndActivate(this.remoteConfig);
  }

  isCategoriesEnabled(): boolean {
    const value = getValue(this.remoteConfig, 'accenture');
  console.log(value.asString());
    return value.asBoolean();
  }
}
