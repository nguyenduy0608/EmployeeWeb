import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { within, userEvent } from '@storybook/testing-library';
import ProjectWidget from '.';

export default {
    title: 'Component/ProjectWidget',
    component: ProjectWidget,
} as ComponentMeta<typeof ProjectWidget>;

export const Template: ComponentStory<typeof ProjectWidget> = (args) => <ProjectWidget {...args} />;
