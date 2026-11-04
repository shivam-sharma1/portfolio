import { fireEvent, render, screen } from '@testing-library/react';
import ResumeNew from './components/Resume/ResumeNew';
import QueryForm from './components/QueryForm';
import Blogs from './components/Blogs/Blogs';
import Moments from './components/Moments/Moments';
import Journey from './components/About/Journey';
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
  expect(orgs.slice(0, 4)).toEqual([
    'Jaypee University of Engineering and Technology',
    'alphastream.ai',
    'Mercedes-Benz Research and Development India',
    'BMW Techworks India',
  ]);
  expect(screen.getAllByText(/you are here/i)).toHaveLength(1);
  expect(screen.getByText(/May 2025 – Present/)).toBeInTheDocument();
});

test('moments cards never show the same photo twice and keep each photo\'s own caption', () => {
  render(<Moments />);

  const shownPhotos = () =>
    Array.from(document.querySelectorAll('.pc-img.is-in')).map((img) => img.getAttribute('src'));

  const before = shownPhotos();
  expect(before.length).toBeGreaterThan(1);
  expect(new Set(before).size).toBe(before.length);

  const cards = screen.getAllByRole('button', { name: /tap to change the photo/i });
  expect(cards[0]).toHaveTextContent(/mid-thought/i);

  fireEvent.click(cards[0]);

  const after = shownPhotos();
  expect(new Set(after).size).toBe(after.length);
  expect(after).not.toEqual(before);
  expect(cards[0]).not.toHaveTextContent(/mid-thought/i);
  expect(cards[0]).toHaveTextContent(/natural habitat/i);
});
