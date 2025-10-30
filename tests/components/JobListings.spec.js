import { mount } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import JobListings from '@/components/JobListings.vue';

const mockJobs = [
  { id: 1, title: 'Vue Developer' },
  { id: 2, title: 'React Developer' },
];

// Mock the global fetch function
global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(mockJobs),
  })
);

describe('JobListings', () => {
  beforeEach(() => {
    global.fetch.mockClear();
  });

  it('fetches jobs and renders them', async () => {
    const wrapper = mount(JobListings);
    await wrapper.vm.$nextTick(); // Wait for the component to mount
    await wrapper.vm.$nextTick(); // Wait for the fetch promise to resolve
    await wrapper.vm.$nextTick(); // Wait for the DOM to update

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith('/jobs.json');
    expect(wrapper.findAllComponents({ name: 'JobListing' }).length).toBe(2);
  });
});
