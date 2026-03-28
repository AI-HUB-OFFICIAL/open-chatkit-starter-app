import { useMemo } from "react";
import { ChatKit, useChatKit } from "@openai/chatkit-react";
import { createClientSecretFetcher, workflowId } from "../lib/chatkitSession";

export function ChatKitPanel() {
  const getClientSecret = useMemo(
    () => createClientSecretFetcher(workflowId),
    []
  );

  const chatkit = useChatKit({
    api: { getClientSecret },
    theme: {
      colorScheme: 'dark',
      radius: 'pill',
      density: 'normal',
      color: {
        grayscale: {
          hue: 360,
          tint: 9,
          shade: -3
        },
        accent: {
          primary: '#580a0a',
          level: 1
        },
        surface: {
          background: '#390404',
          foreground: '#200e0e'
        }
      },
      typography: {
        baseSize: 17,
        fontFamily: 'Lora, serif',
        fontSources: [
          {
            family: 'Lora',
            src: 'https://fonts.gstatic.com/s/lora/v37/0QIvMX1D_JOuMwr7I_FMl_E.woff2',
            weight: 400,
            style: 'normal',
            display: 'swap'
          }
        // ...and 7 more font sources
        ]
      }
    },
    composer: {
      placeholder: 'Ask something',
      attachments: {
        enabled: true,
        maxCount: 5,
        maxSize: 10485760
      },
      tools: [
        {
          id: 'search_docs',
          label: 'Search docs',
          shortLabel: 'Docs',
          placeholderOverride: 'Search documentation',
          icon: 'book-open',
          pinned: false
        }
        // ...and 1 more tool
      ],
      models: [
        {
          id: 'gpt-5',
          label: 'gpt-5',
          description: 'Balanced intelligence',
          'default': true
        }
        // ...and 3 more models
      ],
    },
    startScreen: {
      greeting: 'Hello how are you?',
      prompts: [
        {
          icon: 'circle-question',
          label: 'What is ChatKit?',
          prompt: 'What is ChatKit?'
        }]
    },
  });

  return (
    <div className="flex h-[90vh] w-full rounded-2xl bg-white shadow-sm transition-colors dark:bg-slate-900">
      <ChatKit control={chatkit.control} className="h-full w-full" />
    </div>
  );
}
