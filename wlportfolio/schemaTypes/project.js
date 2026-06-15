export default {
    name: 'project',
    title: 'Project',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
      },
      {
        name: 'time',
        title: 'Time',
        type: 'string',
      },
      {
        name: 'description',
        title: 'Description',
        type: 'text',
      },
      {
        name: 'learnings',
        title: 'Learnings',
        type: 'array',
        of: [{ type: 'string' }],
      },
      {
        name: 'after_project',
        title: 'Thoughts on the project / further improvements',
        type: 'text',
      },
      {
        name: 'github_url',
        title: 'GitHub URL',
        type: 'url',
      },
      {
        name: 'live_url',
        title: 'Live URL',
        type: 'url',
      },
      {
        name: 'image',
        title: 'Image',
        type: 'image',
        options: {
          hotspot: true, 
        },
        fields: [
          {
            name: 'alt',
            title: 'Alt Text',
            type: 'string',
            options: {
              isHighlighted: true,
            },
          },
        ],
      },
      {
        name: 'gallery',
        title: 'Gallery (up to 4 images)',
        description:
          'Shown in the Selected Work dropdown. The first image is the large square; the rest stack in the column beside it. Max 4.',
        type: 'array',
        of: [
          {
            type: 'image',
            options: { hotspot: true },
            fields: [
              {
                name: 'alt',
                title: 'Alt Text',
                type: 'string',
                options: { isHighlighted: true },
              },
            ],
          },
        ],
        options: { layout: 'grid' },
        validation: (Rule) => Rule.max(4),
      },
      {
        name: 'technologies',
        title: 'Technologies',
        type: 'array',
        of: [{ type: 'string' }],
      },
    ],
  }