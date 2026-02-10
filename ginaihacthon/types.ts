
export interface CampaignInput {
  productName: string;
  productDescription: string;
  targetAudience: string;
  campaignGoal: 'brand_awareness' | 'lead_generation' | 'sales_conversion' | 'community_engagement';
  tone: string;
}

export interface CampaignOutput {
  strategy: {
    campaignName: string;
    keyMessage: string;
    coreValues: string[];
    hashtags: string[];
  };
  email: {
    subject: string;
    body: string;
  };
  socialMedia: {
    instagram: string;
    twitter: string;
    linkedin: string;
  };
  adCopy: {
    googleAds: string;
    facebookAds: string;
  };
  blogPost: {
    title: string;
    excerpt: string;
  };
  imagePrompt: string;
}

export interface CampaignState {
  input: CampaignInput | null;
  output: CampaignOutput | null;
  imageUrl: string | null;
  isGenerating: boolean;
  isGeneratingImage: boolean;
  error: string | null;
}
