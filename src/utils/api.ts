import type {
  AvatarFormData,
  CardData,
  CardFormData,
  UserData,
  UserFormData,
} from '../types/types.ts';

interface ApiOptions {
  baseUrl: string;
  headers: Record<string, string>;
}

class Api {
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;

  constructor({ baseUrl, headers }: ApiOptions) {
    this.baseUrl = baseUrl;
    this.headers = headers;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: this.headers,
    });

    if (response.ok) {
      return (await response.json()) as T;
    }

    throw new Error(`Error: ${response.status}`);
  }

  public async getUserInfo(): Promise<UserData> {
    return this.request<UserData>('/users/me');
  }

  public async getInitialCards(): Promise<CardData[]> {
    return this.request<CardData[]>('/cards');
  }

  public async updateUserInfo(data: UserFormData): Promise<UserData> {
    return this.request<UserData>('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  public async updateAvatar(data: AvatarFormData): Promise<UserData> {
    return this.request<UserData>('/users/me/avatar', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  public async addCard(data: CardFormData): Promise<CardData> {
    return this.request<CardData>('/cards', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  public async deleteCard(cardId: string): Promise<void> {
    await this.request<{ message: string }>(`/cards/${cardId}`, {
      method: 'DELETE',
    });
  }

  public async addLike(cardId: string): Promise<CardData> {
    return this.request<CardData>(`/cards/${cardId}/likes`, {
      method: 'PUT',
    });
  }

  public async removeLike(cardId: string): Promise<CardData> {
    return this.request<CardData>(`/cards/${cardId}/likes`, {
      method: 'DELETE',
    });
  }
}

const api = new Api({
  baseUrl: 'https://around-api.es.tripleten-services.com/v1',
  headers: {
    authorization: '76c10efa-0ebb-46da-af77-af3ccc6709b8',
    'Content-Type': 'application/json',
  },
});

export default api;
