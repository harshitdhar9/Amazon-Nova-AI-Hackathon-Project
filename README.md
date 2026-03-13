# Nova AI Writing Assistant

The Nova AI Writing Assistant is an intelligent content generation system built for the **Amazon Nova AI Hackathon**. It allows users to transform simple input text into structured, high-quality written content tailored to a specific purpose, audience, and tone. By leveraging modern foundation models, the system dynamically adapts its writing style and structure to generate content that closely resembles real human writing.

The application focuses on making AI-assisted writing more practical and flexible by allowing users to guide the generation process through intent, audience targeting, and tone control. Instead of producing generic AI responses, the system constructs contextual prompts and generates refined content suitable for real-world use cases such as emails, blog posts, product descriptions, announcements, and startup pitches.

---

## Key Functionalities

### Intent-Driven Content Generation

Users specify the purpose of the content they want to create. The system interprets this intent and generates text that aligns with the desired outcome, whether it is to inform, persuade, promote, or explain.

### Tone Customization

The assistant supports multiple tones including professional, friendly, persuasive, and conversational. This allows the generated content to match the context in which it will be used.

### Audience Targeting

Users can define the target audience for their content, such as students, professionals, investors, or general readers. The system adjusts vocabulary, phrasing, and complexity accordingly.

### Multiple Content Formats

The assistant can generate various types of written content including:

* Blog posts
* Marketing emails
* Product descriptions
* Notices and announcements
* Startup pitches
* Informational articles

Each format follows a natural structure appropriate for that specific content type.

### Human-Like Text Generation

The prompt construction process includes writing guidelines that encourage natural sentence variation, conversational phrasing, and realistic flow. This reduces the robotic style often associated with AI-generated text.

### Voice Output with AI Speech

Generated content can also be converted into speech, allowing users to listen to the output. This improves accessibility and enables use cases such as narration, voice previews, and spoken content review.

### Interactive Writing Interface

The user interface allows writers to experiment with different combinations of tone, intent, and audience in real time. This makes the system useful for brainstorming, refining ideas, and rapidly generating variations of the same content.

### Content Copy and Playback

Users can easily copy generated content or listen to it using integrated speech playback. This improves usability and allows generated content to be quickly reused across different platforms.

---

## Deployment

The Nova AI Writing Assistant is deployed as a full-stack web application.

The **backend API** is deployed on **Render**, providing scalable server-side processing and handling AI inference requests. The backend manages prompt construction, model communication, and speech synthesis.

The **frontend application** is deployed on **Vercel**, delivering a fast and responsive interface that enables users to interact with the writing assistant seamlessly.

This separation of frontend and backend services allows the system to remain lightweight, scalable, and easily accessible through a modern web interface.

---

## Purpose of the Project

This project was developed as part of the **Amazon Nova AI Hackathon**, showcasing how foundation models can be used to build practical AI-powered writing tools. The goal is to demonstrate how prompt engineering, intent-driven generation, and user-guided parameters can create a flexible and intelligent content generation system.

The Nova AI Writing Assistant highlights the potential of AI in enhancing productivity, assisting with creative writing, and enabling users to quickly produce structured, audience-aware content.
