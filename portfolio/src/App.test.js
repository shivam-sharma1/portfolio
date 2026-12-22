import { fireEvent, render, screen } from '@testing-library/react';
import ResumeNew from './components/Resume/ResumeNew';
import QueryForm from './components/QueryForm';
import Blogs from './components/Blogs/Blogs';
import Moments from './components/Moments/Moments';
import Journey from './components/About/Journey';
import { advanceSlots, initialSlots } from './utils/slots';
import { getBlogBootstrap, getBlogBySlug, postQuery } from './services/api';

jest.mock('./components/Blogs/Comments', () => () => <div>Comments</div>);
jest.mock('./services/api', () => ({
  getBlogBootstrap: jest.fn(),
  getBlogBySlug: jest.fn(),
  postQuery: jest.fn(),
}));

test('resume download button saves the pdf with the correct name instead of opening a new tab', () => {
  render(<ResumeNew />);

  const downloadButton = screen.getByRole('button', { name: /download resume/i });

  expect(downloadButton).toHaveAttribute('download', 'Shivam Sharma.pdf');
  expect(downloadButton).not.toHaveAttribute('target', '_blank');
});

test('inquiry form updates budget options when currency is changed', () => {
  render(<QueryForm />);

  const currencySelect = screen.getByRole('combobox', { name: /currency/i });
  fireEvent.change(currencySelect, { target: { value: 'INR' } });

  expect(screen.getByRole('combobox', { name: /budget/i })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: /under ₹5,00,000/i })).toBeInTheDocument();
  expect(screen.queryByRole('option', { name: /under \$5,000/i })).not.toBeInTheDocument();
});

test('inquiry form renders optional mobile fields and still allows submission without them', async () => {
  postQuery.mockResolvedValue({ ok: true });

  render(<QueryForm />);

  expect(screen.getByLabelText(/country code/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/mobile number/i)).toBeInTheDocument();

  fireEvent.change(screen.getByPlaceholderText(/name/i), {
    target: { value: 'Shivam Sharma' },
  });
  fireEvent.change(screen.getByPlaceholderText(/email/i), {
    target: { value: 'shivam@example.com' },
  });
  fireEvent.change(screen.getByRole('combobox', { name: /focus area/i }), {
    target: { value: 'Software Consultation' },
  });
  fireEvent.change(
    screen.getByPlaceholderText(/briefly describe your product, current challenge, and what success looks like/i),
    {
      target: { value: 'Need help with platform architecture.' },
    }
  );

  fireEvent.click(screen.getByRole('button', { name: /send message/i }));

  expect(await screen.findByText(/thanks! your message has been sent/i)).toBeInTheDocument();
  expect(postQuery).toHaveBeenCalledWith(
    expect.objectContaining({
      phone: null,
    })
  );
});

test('blogs page selects the first available blog from the bootstrap response', async () => {
  getBlogBootstrap.mockResolvedValue({
    categories: {
      Engineering: [{ title: 'First Engineering Post', slug: 'first-engineering-post' }],
    },
    initialBlog: {
      _id: '1',
      title: 'First Engineering Post',
      slug: 'first-engineering-post',
      category: 'Engineering',
      author: 'Shivam Sharma',
      createdAt: '2024-01-01T00:00:00.000Z',
      content: 'First paragraph\n\nSecond paragraph',
    },
  });

  render(<Blogs />);

  expect(await screen.findByText(/first paragraph/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /first engineering post/i })).toBeInTheDocument();
  expect(getBlogBySlug).not.toHaveBeenCalled();
});

test('blogs page shows a loader before bootstrap data arrives', () => {
  getBlogBootstrap.mockReturnValue(new Promise(() => {}));

  render(<Blogs />);

  expect(screen.getByLabelText(/loading blogs/i)).toBeInTheDocument();
});

test('journey lists every stop in order and marks BMW as the current one', () => {
  render(<Journey />);

  const orgs = screen.getAllByRole('heading', { level: 3 }).map((el) => el.textContent);
  expect(orgs).toEqual([
    'Jaypee University of Engineering and Technology',
    'alphastream.ai',
    'Mercedes-Benz Research and Development India',
    'BMW Techworks India',
  ]);
  expect(screen.getAllByText('Current')).toHaveLength(1);
  expect(screen.getByText(/May 2025 – Present/)).toBeInTheDocument();
});

test('journey details open and close from the toggle', () => {
  render(<Journey />);

  const toggles = screen.getAllByRole('button', { name: /details/i });
  expect(toggles[0]).toHaveAttribute('aria-expanded', 'false');
  expect(toggles[3]).toHaveAttribute('aria-expanded', 'true');

  fireEvent.click(toggles[0]);
  expect(toggles[0]).toHaveAttribute('aria-expanded', 'true');
});

test('moments renders a photo card with its own caption', () => {
  render(<Moments />);

  expect(screen.getByRole('button', { name: /show another photo/i })).toBeInTheDocument();
  expect(screen.getByText('At work')).toBeInTheDocument();
});

test('photo cards never show the same photo twice, whatever the photo count', () => {
  [3, 4, 7].forEach((photoCount) => {
    let state = initialSlots(photoCount, 3);
    for (let i = 0; i < 200; i += 1) {
      state = advanceSlots(state, i % 3, photoCount);
      expect(new Set(state.slots).size).toBe(state.slots.length);
    }
  });
});
